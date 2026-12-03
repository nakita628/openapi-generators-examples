import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const topfeedsHandler = new Hono().get(
  '/topfeeds/:tag/:mode',
  describeRoute({
    description: 'Returns a list of `article_ids` (length: 25) for the given `tag` and `mode`.\n',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type({ 'topfeeds?': 'string[]' })) } },
        description: 'OK',
      },
    },
    summary: 'Get Topfeeds',
    tags: ['Misc'],
  }),
  validator('param', type({ tag: 'string', mode: 'string' })),
  validator(
    'query',
    type({
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
