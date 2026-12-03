import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const topWriterHandler = new Hono().get(
  '/top_writer/:topic_slug',
  describeRoute({
    description:
      'Returns a list of top writers (`user_ids`) within a particular topic/niche (`topic_slug`). \ne.g. \n- blockchain\n- relationships\n- artificial-intelligence, etc ...\n\n**Note:** You can use optional `count` query parameter to limit the number of results.  The maximum number of top writers within a topic/niche will be 250.\n',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type({ 'top_writers?': 'string[]' })) } },
        description: 'OK',
      },
    },
    summary: 'Get Top Writers',
    tags: ['Misc'],
  }),
  validator('param', type({ topic_slug: 'string' })),
  validator(
    'query',
    type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
