import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AnchoreImageTagSummaryListSchema, ApiErrorResponseSchema } from '../components'

export const summariesHandler = new Hono().get(
  '/summaries/imagetags',
  describeRoute({
    description: 'List all image tags visible to the user',
    operationId: 'list_imagetags',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(AnchoreImageTagSummaryListSchema) } },
        description: 'successful operation',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
        description: 'Internal Error',
      },
    },
    summary: 'List all visible image digests and tags',
    tags: ['Summaries'],
  }),
  validator(
    'query',
    z.object({
      image_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['all', 'active', 'deleting'])),
        )
        .default(['active'])
        .exactOptional(),
    }),
  ),
  validator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
