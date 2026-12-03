import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MagazinesQueryOrderbySchema, SearchQuerySortSchema } from '../components'

export const magazinesHandler = new Hono().get(
  '/magazines',
  sValidator(
    'query',
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
      'order_by?': MagazinesQueryOrderbySchema,
      'sort?': SearchQuerySortSchema,
      'letter?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
