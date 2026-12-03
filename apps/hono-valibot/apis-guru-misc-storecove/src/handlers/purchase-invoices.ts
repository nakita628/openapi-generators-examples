import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const purchaseInvoicesHandler = new Hono()
  .get(
    '/purchase_invoices/:guid',
    sValidator(
      'param',
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.object({ pmv: v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_invoices/:guid/:packaging',
    sValidator(
      'param',
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        packaging: v.optional(v.picklist(['json', 'ubl', 'original']), 'json'),
      }),
    ),
    sValidator('query', v.object({ pmv: v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_invoices/:guid/:packaging/:package_version',
    sValidator(
      'param',
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        packaging: v.optional(v.literal('ubl'), 'ubl'),
        package_version: v.optional(
          v.picklist(['si11', 'si12', 'si20', 'aunz', 'sg', 'jp', 'en16931', 'original']),
          'si11',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
