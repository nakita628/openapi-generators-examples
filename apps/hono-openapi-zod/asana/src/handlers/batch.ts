import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(z.object({ data: z.array(BatchResponseSchema).exactOptional() })),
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
    z.object({
      opt_pretty: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['body', 'headers', 'status_code'])),
        )
        .exactOptional(),
    }),
  ),
  validator('json', z.object({ data: BatchRequestSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
