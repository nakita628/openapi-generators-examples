import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TaxRatesSchema } from '../components'

export const taxRatesHandler = new Hono()
  .get(
    '/TaxRates',
    sValidator('query', v.partial(v.object({ where: v.string(), order: v.string() }))),
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/TaxRates',
    sValidator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    sValidator('json', TaxRatesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/TaxRates',
    sValidator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    sValidator('json', TaxRatesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/TaxRates/:TaxType',
    sValidator('param', v.object({ TaxType: v.string() })),
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
