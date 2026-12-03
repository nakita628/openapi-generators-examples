import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CurrencySchema } from '../components'

export const currenciesHandler = new Hono()
  .get(
    '/Currencies',
    sValidator('query', v.partial(v.object({ where: v.string(), order: v.string() }))),
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Currencies',
    sValidator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    sValidator('json', CurrencySchema),
    (c) => { throw new Error('Not implemented') },
  )
