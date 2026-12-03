import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      image_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'active', 'deleting'])),
        ),
        ['active'],
      ),
    }),
  ),
  validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
