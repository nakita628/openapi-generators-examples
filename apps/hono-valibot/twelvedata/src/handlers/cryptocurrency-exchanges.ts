import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FormatEnumSchema } from '../components'

export const cryptocurrencyExchangesHandler = new Hono().get(
  '/cryptocurrency_exchanges',
  sValidator(
    'query',
    v.object({ format: v.optional(FormatEnumSchema), delimiter: v.optional(v.string(), ';') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
