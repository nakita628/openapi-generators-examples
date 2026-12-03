import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ArticleSchema } from '../components'

export const contentJsonHandler = new Hono().get(
  '/content.json',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  copyright: v.string(),
                  num_results: v.pipe(v.number(), v.integer()),
                  results: v.array(ArticleSchema),
                  status: v.string(),
                }),
              ),
            ),
          },
        },
        description: 'An array of Articles',
      },
    },
  }),
  validator('query', v.object({ url: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
