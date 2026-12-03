import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DocSchema } from '../components'

export const yearHandler = new Hono().get(
  '/:year/:month.json',
  describeRoute({
    description:
      'The Archive API provides lists of NYT articles by month going back to 1851.  Simply pass in the year and month you want and it returns a JSON object with all articles for that month.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                response: z
                  .object({
                    docs: z.array(DocSchema).exactOptional(),
                    meta: z
                      .object({
                        hits: z.int().exactOptional(),
                        offset: z.int().exactOptional(),
                        time: z.int().exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'The docs requested.',
      },
    },
    summary: 'Archive API',
    tags: ['Archive'],
  }),
  validator(
    'param',
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1851).max(2030),
        )
        .default(2016),
      month: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(12),
        )
        .default(1),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
