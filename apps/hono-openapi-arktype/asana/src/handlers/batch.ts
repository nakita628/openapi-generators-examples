import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(type({ 'data?': type(BatchResponseSchema).array() })),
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
    type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'body' | 'headers' | 'status_code'").array(),
      ),
    }),
  ),
  validator('json', type({ 'data?': BatchRequestSchema })),
  (c) => { throw new Error('Not implemented') },
)
