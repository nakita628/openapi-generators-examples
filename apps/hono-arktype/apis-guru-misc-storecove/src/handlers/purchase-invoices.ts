import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const purchaseInvoicesHandler = new Hono()
  .get(
    '/purchase_invoices/:guid',
    sValidator('param', type({ guid: 'string.uuid' })),
    sValidator('query', type({ 'pmv?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_invoices/:guid/:packaging',
    sValidator('param', type({ guid: 'string.uuid', packaging: "'json' | 'ubl' | 'original'" })),
    sValidator('query', type({ 'pmv?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_invoices/:guid/:packaging/:package_version',
    sValidator(
      'param',
      type({
        guid: 'string.uuid',
        packaging: "'ubl'",
        package_version: "'si11' | 'si12' | 'si20' | 'aunz' | 'sg' | 'jp' | 'en16931' | 'original'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
