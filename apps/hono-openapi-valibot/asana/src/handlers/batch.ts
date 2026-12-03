import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BatchRequestSchema,
  BatchResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const batchHandler = new Hono().post(
  '/batch',
  describeRoute({
    summary: 'Submit parallel requests',
    description: "Make multiple requests in parallel to Asana's API.",
    tags: ['Batch API'],
    operationId: 'createBatchRequest',
    responses: {
      '200': {
        description: 'Successfully completed the requested batch API operations.',
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ data: v.array(BatchResponseSchema) }))),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    security: [{ personalAccessToken: [] }, { oauth2: [] }],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        opt_pretty: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        opt_fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['body', 'headers', 'status_code'])),
        ),
      }),
    ),
  ),
  validator('json', v.partial(v.object({ data: BatchRequestSchema }))),
  (c) => { throw new Error('Not implemented') },
)
