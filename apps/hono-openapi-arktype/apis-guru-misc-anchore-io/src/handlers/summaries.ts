import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'image_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'active' | 'deleting'").array(),
      ),
    }),
  ),
  validator('header', type({ 'x-anchore-account?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
