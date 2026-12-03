import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const openaiHandler = new Hono()
  .get('/openai/details', sValidator('query', type({ ids: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/openai/search',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'price_min?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_max?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'similar_to_id?': 'string',
        'num_results?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
