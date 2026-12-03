import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'total_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string')
          .and(/(?i)^(all|none)$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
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
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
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
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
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
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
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
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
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
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        transaction_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/refunds',
    sValidator(
      'param',
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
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
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        transaction_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/generate-qr-code',
    sValidator(
      'param',
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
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
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoicing/invoices/:invoice_id',
    sValidator(
      'param',
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'send_to_recipient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'send_to_invoicer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        invoice_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/search-invoices',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'total_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        'fields?': type('string')
          .and(/(?i)^(all|none)$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/invoicing/templates', sValidator('json', TemplateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/invoicing/templates/:template_id',
    sValidator(
      'param',
      type({
        template_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoicing/templates/:template_id',
    sValidator(
      'param',
      type({
        template_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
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
      type({
        template_id: type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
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
      type({
        id: type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
