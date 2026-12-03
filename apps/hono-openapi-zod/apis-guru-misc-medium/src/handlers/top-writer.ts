import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const topWriterHandler = new Hono().get(
  '/top_writer/:topic_slug',
  describeRoute({
    description:
      'Returns a list of top writers (`user_ids`) within a particular topic/niche (`topic_slug`). \ne.g. \n- blockchain\n- relationships\n- artificial-intelligence, etc ...\n\n**Note:** You can use optional `count` query parameter to limit the number of results.  The maximum number of top writers within a topic/niche will be 250.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                top_writers: z
                  .array(z.string().meta({ examples: ['1985b61817c3'] }))
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Top Writers',
    tags: ['Misc'],
  }),
  validator('param', z.object({ topic_slug: z.string().meta({ examples: ['relationships'] }) })),
  validator(
    'query',
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
