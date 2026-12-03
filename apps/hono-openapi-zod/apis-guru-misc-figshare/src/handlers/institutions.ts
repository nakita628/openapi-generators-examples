import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ArticleSchema } from '../components'

export const institutionsHandler = new Hono().get(
  '/institutions/:institution_string_id/articles/filter-by',
  describeRoute({
    description: 'Returns a list of articles belonging to the institution',
    operationId: 'institution_articles',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(ArticleSchema)) } },
        description: 'OK. An array of articles',
      },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Public Licenses',
    tags: ['institutions'],
  }),
  validator('param', z.object({ institution_string_id: z.string() })),
  validator('query', z.object({ resource_id: z.string(), filename: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
