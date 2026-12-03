import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const suggestHandler = new Hono().get(
  '/suggest/v1/:type',
  sValidator(
    'param',
    type({ type: "'entity' | 'category' | 'publisher' | 'dataset' | 'question'" }),
  ),
  sValidator(
    'query',
    type({
      query: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'variable_id?': 'string',
      'app_token?': 'string',
    }),
  ),
  sValidator('header', type({ 'x-app-token?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
