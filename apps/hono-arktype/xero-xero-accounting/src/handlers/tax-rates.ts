import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TaxRatesSchema } from '../components'

export const taxRatesHandler = new Hono()
  .get(
    '/TaxRates',
    sValidator('query', type({ 'where?': 'string', 'order?': 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/TaxRates',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', TaxRatesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/TaxRates',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', TaxRatesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/TaxRates/:TaxType',
    sValidator('param', type({ TaxType: 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
