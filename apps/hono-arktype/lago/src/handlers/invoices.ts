import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  PaymentMethodReferenceSchema,
  InvoiceOneOffCreateInputSchema,
  InvoiceUpdateInputSchema,
  InvoicePreviewInputSchema,
  InvoiceVoidInputSchema,
} from '../components'

export const invoicesHandler = new Hono()
  .get(
    '/invoices',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'external_customer_id?': 'string',
        'amount_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'issuing_date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'issuing_date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'status?': "'draft' | 'finalized' | 'failed' | 'pending' | 'voided'",
        'statuses[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'draft' | 'finalized' | 'failed' | 'pending' | 'voided'").array(),
        ),
        'payment_status?': "'pending' | 'failed' | 'succeeded'",
        'payment_statuses[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pending' | 'failed' | 'succeeded'").array(),
        ),
        'payment_overdue?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_term?': 'string',
        'currency?': 'string',
        'payment_dispute_lost?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'partially_paid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'settlements[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'payment' | 'credit_note'").array(),
        ),
        'invoice_type?':
          "'subscription' | 'add_on' | 'credit' | 'one_off' | 'advance_charges' | 'progressive_billing'",
        'self_billed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'billing_entity_codes[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata[key]?': 'string',
        'purchase_order_number?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/invoices', sValidator('json', InvoiceOneOffCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/invoices/:lago_id', sValidator('param', type({ lago_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/invoices/:lago_id',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    sValidator('json', InvoiceUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/invoices/:lago_id', sValidator('param', type({ lago_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/invoices/:lago_id/download',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/download_xml',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:lago_id/finalize',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/lose_dispute',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:lago_id/refresh',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/retry',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/payment_url',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/invoices/preview', sValidator('json', InvoicePreviewInputSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/invoices/:lago_id/retry_payment',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    sValidator('json', type({ 'payment_method?': PaymentMethodReferenceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/void',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    sValidator('json', InvoiceVoidInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
