import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ArticleSchema } from '../components'

export const contentJsonHandler = new Hono().get(
  '/content.json',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                copyright: z.string().exactOptional(),
                num_results: z.int().exactOptional(),
                results: z.array(ArticleSchema).exactOptional(),
                status: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'An array of Articles',
      },
    },
  }),
  validator('query', z.object({ url: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
