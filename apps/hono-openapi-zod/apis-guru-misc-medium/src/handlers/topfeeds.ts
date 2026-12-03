import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const topfeedsHandler = new Hono().get(
  '/topfeeds/:tag/:mode',
  describeRoute({
    description: 'Returns a list of `article_ids` (length: 25) for the given `tag` and `mode`.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                topfeeds: z.array(z.string().meta({ examples: ['b2076afc4930'] })).exactOptional(),
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Topfeeds',
    tags: ['Misc'],
  }),
  validator(
    'param',
    z.object({
      tag: z.string().meta({ examples: ['artificial-intelligence'] }),
      mode: z.string().meta({ examples: ['new'] }),
    }),
  ),
  validator(
    'query',
    z.object({
      after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .meta({ examples: [10] })
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(25)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
