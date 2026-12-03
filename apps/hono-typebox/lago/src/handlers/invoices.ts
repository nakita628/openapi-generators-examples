import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        external_customer_id: Type.Optional(
          Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        amount_from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        amount_to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        issuing_date_from: Type.Optional(Type.String({ format: 'date', examples: ['2022-07-08'] })),
        issuing_date_to: Type.Optional(Type.String({ format: 'date', examples: ['2022-08-09'] })),
        status: Type.Optional(
          Type.Union([
            Type.Literal('draft'),
            Type.Literal('finalized'),
            Type.Literal('failed'),
            Type.Literal('pending'),
            Type.Literal('voided'),
          ]),
        ),
        'statuses[]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('draft'),
              Type.Literal('finalized'),
              Type.Literal('failed'),
              Type.Literal('pending'),
              Type.Literal('voided'),
            ]),
          ),
        ),
        payment_status: Type.Optional(
          Type.Union([Type.Literal('pending'), Type.Literal('failed'), Type.Literal('succeeded')]),
        ),
        'payment_statuses[]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('failed'),
              Type.Literal('succeeded'),
            ]),
          ),
        ),
        payment_overdue: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search_term: Type.Optional(Type.String({ examples: ['Jane'] })),
        currency: Type.Optional(Type.String({ examples: ['EUR'] })),
        payment_dispute_lost: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        partially_paid: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'settlements[]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('payment'), Type.Literal('credit_note')]), {
            examples: [['payment', 'credit_note']],
          }),
        ),
        invoice_type: Type.Optional(
          Type.Union([
            Type.Literal('subscription'),
            Type.Literal('add_on'),
            Type.Literal('credit'),
            Type.Literal('one_off'),
            Type.Literal('advance_charges'),
            Type.Literal('progressive_billing'),
          ]),
        ),
        self_billed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'billing_entity_codes[]': Type.Optional(
          Type.Array(Type.String(), { examples: [['acme_corp', 'foo_bar']] }),
        ),
        'metadata[key]': Type.Optional(Type.String({ examples: ['someValue'] })),
        purchase_order_number: Type.Optional(Type.String({ examples: ['PO-123'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/invoices', tbValidator('json', InvoiceOneOffCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/invoices/:lago_id',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:lago_id',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator('json', InvoiceUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/invoices/:lago_id',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/download',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/download_xml',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:lago_id/finalize',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/lose_dispute',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:lago_id/refresh',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/retry',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/payment_url',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/invoices/preview', tbValidator('json', InvoicePreviewInputSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/invoices/:lago_id/retry_payment',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ payment_method: Type.Optional(PaymentMethodReferenceSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:lago_id/void',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator('json', InvoiceVoidInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
