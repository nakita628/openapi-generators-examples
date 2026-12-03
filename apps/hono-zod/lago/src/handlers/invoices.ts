import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        amount_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [9000] })
          .exactOptional(),
        amount_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [100000] })
          .exactOptional(),
        issuing_date_from: z.iso
          .date()
          .meta({ examples: ['2022-07-08'] })
          .exactOptional(),
        issuing_date_to: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        status: z.enum(['draft', 'finalized', 'failed', 'pending', 'voided']).exactOptional(),
        'statuses[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['draft', 'finalized', 'failed', 'pending', 'voided'])),
          )
          .exactOptional(),
        payment_status: z.enum(['pending', 'failed', 'succeeded']).exactOptional(),
        'payment_statuses[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['pending', 'failed', 'succeeded'])),
          )
          .exactOptional(),
        payment_overdue: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['Jane'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        payment_dispute_lost: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        partially_paid: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'settlements[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['payment', 'credit_note'])),
          )
          .meta({ examples: [['payment', 'credit_note']] })
          .exactOptional(),
        invoice_type: z
          .enum([
            'subscription',
            'add_on',
            'credit',
            'one_off',
            'advance_charges',
            'progressive_billing',
          ])
          .exactOptional(),
        self_billed: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['acme_corp', 'foo_bar']] })
          .exactOptional(),
        'metadata[key]': z
          .string()
          .meta({ examples: ['someValue'] })
          .exactOptional(),
        purchase_order_number: z
          .string()
          .meta({ examples: ['PO-123'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/invoices', sValidator('json', InvoiceOneOffCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/invoices/:lago_id',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:lago_id',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    sValidator('json', InvoiceUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/invoices/:lago_id',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/download',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/download_xml',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:lago_id/finalize',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/lose_dispute',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:lago_id/refresh',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/retry',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/payment_url',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/invoices/preview', sValidator('json', InvoicePreviewInputSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/invoices/:lago_id/retry_payment',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    sValidator('json', z.object({ payment_method: PaymentMethodReferenceSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/void',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    sValidator('json', InvoiceVoidInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
