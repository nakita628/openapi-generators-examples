import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ArticleSchema } from '../components'

export const institutionsHandler = new Hono().get(
  '/institutions/:institution_string_id/articles/filter-by',
  describeRoute({
    description: 'Returns a list of articles belonging to the institution',
    operationId: 'institution_articles',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(ArticleSchema)) } },
        description: 'OK. An array of articles',
      },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Public Licenses',
    tags: ['institutions'],
  }),
  validator('param', v.object({ institution_string_id: v.string() })),
  validator('query', v.object({ resource_id: v.string(), filename: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
