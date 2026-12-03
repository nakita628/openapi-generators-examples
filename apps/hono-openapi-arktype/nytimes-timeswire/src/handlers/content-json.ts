import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ArticleSchema } from '../components'

export const contentJsonHandler = new Hono().get(
  '/content.json',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'copyright?': 'string',
                'num_results?': 'number.integer',
                'results?': type(ArticleSchema).array(),
                'status?': 'string',
              }),
            ),
          },
        },
        description: 'An array of Articles',
      },
    },
  }),
  validator('query', type({ url: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
