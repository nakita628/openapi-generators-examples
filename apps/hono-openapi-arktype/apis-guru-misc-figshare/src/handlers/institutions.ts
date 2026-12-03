import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ArticleSchema } from '../components'

export const institutionsHandler = new Hono().get(
  '/institutions/:institution_string_id/articles/filter-by',
  describeRoute({
    description: 'Returns a list of articles belonging to the institution',
    operationId: 'institution_articles',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(ArticleSchema).array()) } },
        description: 'OK. An array of articles',
      },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Public Licenses',
    tags: ['institutions'],
  }),
  validator('param', type({ institution_string_id: 'string' })),
  validator('query', type({ resource_id: 'string', filename: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
