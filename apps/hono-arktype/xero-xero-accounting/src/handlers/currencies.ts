import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CurrencySchema } from '../components'

export const currenciesHandler = new Hono()
  .get(
    '/Currencies',
    sValidator('query', type({ 'where?': 'string', 'order?': 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Currencies',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', CurrencySchema),
    (c) => { throw new Error('Not implemented') },
  )
