import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const purchaseInvoicesHandler = new Hono()
  .get(
    '/purchase_invoices/:guid',
    sValidator('param', z.object({ guid: z.uuid() })),
    sValidator('query', z.object({ pmv: z.string().default('1.0').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_invoices/:guid/:packaging',
    sValidator(
      'param',
      z.object({ guid: z.uuid(), packaging: z.enum(['json', 'ubl', 'original']).default('json') }),
    ),
    sValidator('query', z.object({ pmv: z.string().default('1.0').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_invoices/:guid/:packaging/:package_version',
    sValidator(
      'param',
      z.object({
        guid: z.uuid(),
        packaging: z.literal('ubl').default('ubl'),
        package_version: z
          .enum(['si11', 'si12', 'si20', 'aunz', 'sg', 'jp', 'en16931', 'original'])
          .default('si11'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
