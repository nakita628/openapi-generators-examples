import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        total_required: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fields: Type.Optional(
          Type.String({
            pattern: '(?i)^(all|none)$',
            minLength: 0,
            maxLength: 2147483647,
            default: 'all',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/invoicing/invoices', tbValidator('json', InvoiceSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/invoicing/invoices/:invoice_id/send',
    tbValidator(
      'param',
      Type.Object({
        invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    tbValidator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/remind',
    tbValidator(
      'param',
      Type.Object({
        invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    tbValidator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/cancel',
    tbValidator(
      'param',
      Type.Object({
        invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    tbValidator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/payments',
    tbValidator(
      'param',
      Type.Object({
        invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    tbValidator('json', PaymentDetailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id/payments/:transaction_id',
    tbValidator(
      'param',
      Type.Object({
        invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        transaction_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/refunds',
    tbValidator(
      'param',
      Type.Object({
        invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    tbValidator('json', RefundDetailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id/refunds/:transaction_id',
    tbValidator(
      'param',
      Type.Object({
        invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
        transaction_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/invoices/:invoice_id/generate-qr-code',
    tbValidator(
      'param',
      Type.Object({
        invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    tbValidator('json', QrConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/generate-next-invoice-number',
    tbValidator('json', FetchtypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoicing/invoices/:invoice_id',
    tbValidator(
      'param',
      Type.Object({
        invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoicing/invoices/:invoice_id',
    tbValidator(
      'param',
      Type.Object({
        invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        send_to_recipient: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        send_to_invoicer: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', InvoiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/invoices/:invoice_id',
    tbValidator(
      'param',
      Type.Object({
        invoice_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoicing/search-invoices',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        total_required: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', SearchDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoicing/templates',
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.String({
            pattern: '(?i)^(all|none)$',
            minLength: 0,
            maxLength: 2147483647,
            default: 'all',
          }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/invoicing/templates', tbValidator('json', TemplateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/invoicing/templates/:template_id',
    tbValidator(
      'param',
      Type.Object({
        template_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoicing/templates/:template_id',
    tbValidator(
      'param',
      Type.Object({
        template_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    tbValidator('json', TemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoicing/templates/:template_id',
    tbValidator(
      'param',
      Type.Object({
        template_id: Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/invoicing/accounting-sync/merchant/connections', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/invoicing/accounting-sync/invoices/:id/connections',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 24 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
