import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BatchRequestSchema,
  BatchResponseSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const batchHandler = new Hono().post(
  '/batch',
  describeRoute({
    description: "Make multiple requests in parallel to Asana's API.",
    operationId: 'createBatchRequest',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.object({ data: z.array(BatchResponseSchema).exactOptional() })),
          },
        },
        description: 'Successfully completed the requested batch API operations.',
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    summary: 'Submit parallel requests',
    tags: ['Batch API'],
  }),
  validator(
    'query',
    z.object({
      opt_pretty: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  ),
  validator('json', z.object({ data: BatchRequestSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
