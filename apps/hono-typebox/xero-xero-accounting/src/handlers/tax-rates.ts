import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TaxRatesSchema } from '../components'

export const taxRatesHandler = new Hono()
  .get(
    '/TaxRates',
    tbValidator(
      'query',
      Type.Object({ where: Type.Optional(Type.String()), order: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/TaxRates',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', TaxRatesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/TaxRates',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', TaxRatesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/TaxRates/:TaxType',
    tbValidator('param', Type.Object({ TaxType: Type.String() })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
