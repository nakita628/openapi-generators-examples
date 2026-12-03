import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const embeddingsHandler = new Hono().get(
  '/embeddings/query_hub_scripts',
  sValidator(
    'query',
    type({
      text: 'string',
      'kind?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'app?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
