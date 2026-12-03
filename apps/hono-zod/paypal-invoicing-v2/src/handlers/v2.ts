import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  FetchtypeSchema,
  InvoiceSchema,
  NotificationSchema,
  PaymentDetailSchema,
  QrConfigSchema,
  RefundDetailSchema,
  SearchDataSchema,
  TemplateSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/invoicing/invoices',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        total_required: z.stringbool().default(false).exactOptional(),
        fields: z
          .string()
          .regex(/(?i)^(all|none)$/)
          .min(0)
          .max(2147483647)
          .default('all')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/invoicing/invoices', sValidator('json', InvoiceSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/invoicing/invoices/:invoice_id/send',
    sValidator('param', z.object({ invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647) })),
    sValidator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/remind',
    sValidator('param', z.object({ invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647) })),
    sValidator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/cancel',
    sValidator('param', z.object({ invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647) })),
    sValidator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/payments',
    sValidator('param', z.object({ invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647) })),
    sValidator('json', PaymentDetailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id/payments/:transaction_id',
    sValidator(
      'param',
      z.object({
        invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
        transaction_id: z.string().regex(/^.*$/).min(0).max(2147483647),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/refunds',
    sValidator('param', z.object({ invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647) })),
    sValidator('json', RefundDetailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id/refunds/:transaction_id',
    sValidator(
      'param',
      z.object({
        invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
        transaction_id: z.string().regex(/^.*$/).min(0).max(2147483647),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/generate-qr-code',
    sValidator('param', z.object({ invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647) })),
    sValidator('json', QrConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/generate-next-invoice-number',
    sValidator('json', FetchtypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoicing/invoices/:invoice_id',
    sValidator('param', z.object({ invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoicing/invoices/:invoice_id',
    sValidator('param', z.object({ invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647) })),
    sValidator(
      'query',
      z.object({
        send_to_recipient: z.stringbool().default(true).exactOptional(),
        send_to_invoicer: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('json', InvoiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id',
    sValidator('param', z.object({ invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/search-invoices',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        total_required: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', SearchDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoicing/templates',
    sValidator(
      'query',
      z.object({
        fields: z
          .string()
          .regex(/(?i)^(all|none)$/)
          .min(0)
          .max(2147483647)
          .default('all')
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/invoicing/templates', sValidator('json', TemplateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/invoicing/templates/:template_id',
    sValidator('param', z.object({ template_id: z.string().regex(/^.*$/).min(0).max(2147483647) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoicing/templates/:template_id',
    sValidator('param', z.object({ template_id: z.string().regex(/^.*$/).min(0).max(2147483647) })),
    sValidator('json', TemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/templates/:template_id',
    sValidator('param', z.object({ template_id: z.string().regex(/^.*$/).min(0).max(2147483647) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/invoicing/accounting-sync/merchant/connections', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/invoicing/accounting-sync/invoices/:id/connections',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[0-9]+$/)
          .min(1)
          .max(24),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
