import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FormatEnumSchema } from '../components'

export const cryptocurrencyExchangesHandler = new Hono().get(
  '/cryptocurrency_exchanges',
  sValidator('query', type({ 'format?': FormatEnumSchema, 'delimiter?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
