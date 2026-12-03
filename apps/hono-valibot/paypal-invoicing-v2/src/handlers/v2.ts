import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        total_required: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(?i)^(all|none)$/),
            v.minCodePoints(0),
            v.maxCodePoints(2147483647),
          ),
          'all',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/invoicing/invoices', sValidator('json', InvoiceSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/invoicing/invoices/:invoice_id/send',
    sValidator(
      'param',
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    sValidator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/remind',
    sValidator(
      'param',
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    sValidator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/cancel',
    sValidator(
      'param',
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    sValidator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/payments',
    sValidator(
      'param',
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    sValidator('json', PaymentDetailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id/payments/:transaction_id',
    sValidator(
      'param',
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
        transaction_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/refunds',
    sValidator(
      'param',
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    sValidator('json', RefundDetailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id/refunds/:transaction_id',
    sValidator(
      'param',
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
        transaction_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/generate-qr-code',
    sValidator(
      'param',
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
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
    sValidator(
      'param',
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoicing/invoices/:invoice_id',
    sValidator(
      'param',
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        send_to_recipient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        send_to_invoicer: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator('json', InvoiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id',
    sValidator(
      'param',
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/search-invoices',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        total_required: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', SearchDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoicing/templates',
    sValidator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(?i)^(all|none)$/),
            v.minCodePoints(0),
            v.maxCodePoints(2147483647),
          ),
          'all',
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/invoicing/templates', sValidator('json', TemplateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/invoicing/templates/:template_id',
    sValidator(
      'param',
      v.object({
        template_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoicing/templates/:template_id',
    sValidator(
      'param',
      v.object({
        template_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    sValidator('json', TemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/templates/:template_id',
    sValidator(
      'param',
      v.object({
        template_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/invoicing/accounting-sync/merchant/connections', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/invoicing/accounting-sync/invoices/:id/connections',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(24)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
