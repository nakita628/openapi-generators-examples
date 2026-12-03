import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  top_writers: v.array(
                    v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Top Writers',
    tags: ['Misc'],
  }),
  validator(
    'param',
    v.object({ topic_slug: v.pipe(v.string(), v.metadata({ examples: ['relationships'] })) }),
  ),
  validator(
    'query',
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [10] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
