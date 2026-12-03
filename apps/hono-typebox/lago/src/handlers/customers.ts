import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CurrencySchema,
  CountrySchema,
  CustomerCreateInputSchema,
  CustomerWalletCreateInputSchema,
  WalletUpdateInputSchema,
  WalletMetadataResponseSchema,
  WalletAlertCreateInputSchema,
  WalletAlertBatchCreateInputSchema,
  WalletAlertUpdateInputSchema,
} from '../components'

export const customersHandler = new Hono()
  .get(
    '/customers',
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
        external_id: Type.Optional(
          Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        'account_type[]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('customer'), Type.Literal('partner')]), {
            examples: [['customer', 'partner']],
          }),
        ),
        'billing_entity_codes[]': Type.Optional(
          Type.Array(Type.String(), {
            examples: [['billing_entity_code_1', 'billing_entity_code_2']],
          }),
        ),
        search_term: Type.Optional(Type.String({ examples: ['John Doe'] })),
        'countries[]': Type.Optional(Type.Array(CountrySchema, { examples: [['US', 'FR']] })),
        'states[]': Type.Optional(Type.Array(Type.String(), { examples: [['CA', 'Paris']] })),
        'zipcodes[]': Type.Optional(Type.Array(Type.String(), { examples: [['10115', '75001']] })),
        'currencies[]': Type.Optional(Type.Array(CurrencySchema, { examples: [['USD', 'EUR']] })),
        has_tax_identification_number: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'metadata[key]': Type.Optional(Type.String({ examples: ['value'] })),
        customer_type: Type.Optional(
          Type.Union([Type.Literal('company'), Type.Literal('individual')], {
            examples: ['company'],
          }),
        ),
        has_customer_type: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/customers', tbValidator('json', CustomerCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/:external_customer_id',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/applied_coupons',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('terminated')], {
            examples: ['active'],
          }),
        ),
        'coupon_code[]': Type.Optional(
          Type.Array(Type.String(), { examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/applied_coupons/:applied_coupon_id',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        applied_coupon_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/credit_notes',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        issuing_date_from: Type.Optional(Type.String({ format: 'date', examples: ['2022-07-08'] })),
        issuing_date_to: Type.Optional(Type.String({ format: 'date', examples: ['2022-08-09'] })),
        search_term: Type.Optional(Type.String({ examples: ['Jane'] })),
        currency: Type.Optional(Type.String({ examples: ['EUR'] })),
        reason: Type.Optional(
          Type.Union([
            Type.Literal('product_unsatisfactory'),
            Type.Literal('order_change'),
            Type.Literal('order_cancellation'),
            Type.Literal('fraudulent_charge'),
            Type.Literal('duplicated_charge'),
            Type.Literal('other'),
          ]),
        ),
        credit_status: Type.Optional(
          Type.Union([Type.Literal('available'), Type.Literal('consumed'), Type.Literal('voided')]),
        ),
        refund_status: Type.Optional(
          Type.Union([Type.Literal('pending'), Type.Literal('succeeded'), Type.Literal('failed')]),
        ),
        invoice_number: Type.Optional(Type.String({ examples: ['INV-001-002'] })),
        purchase_order_number: Type.Optional(Type.String({ examples: ['PO-123'] })),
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
        'types[]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('credit'), Type.Literal('refund'), Type.Literal('offset')]),
            { examples: [['credit', 'refund']] },
          ),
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
          Type.Array(Type.String(), {
            examples: [['billing_entity_code_1', 'billing_entity_code_2']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/invoices',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        currency: Type.Optional(Type.String({ examples: ['EUR'] })),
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
        'billing_entity_codes[]': Type.Optional(
          Type.Array(Type.String(), { examples: [['acme_corp', 'foo_bar']] }),
        ),
        'metadata[key]': Type.Optional(Type.String({ examples: ['someValue'] })),
        purchase_order_number: Type.Optional(Type.String({ examples: ['PO-123'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/payments',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        invoice_id: Type.Optional(
          Type.String({ format: 'uuid', examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/payment_requests',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        currency: Type.Optional(Type.String({ examples: ['EUR'] })),
        payment_status: Type.Optional(
          Type.Union([Type.Literal('pending'), Type.Literal('failed'), Type.Literal('succeeded')], {
            examples: ['pending'],
          }),
        ),
        'billing_entity_codes[]': Type.Optional(
          Type.Array(Type.String(), {
            examples: [['billing_entity_code_1', 'billing_entity_code_2']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/portal_url',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/subscriptions',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        currency: Type.Optional(Type.String({ examples: ['EUR'] })),
        external_id: Type.Optional(Type.String({ examples: ['subscription_premium'] })),
        plan_code: Type.Optional(Type.String({ examples: ['premium'] })),
        overridden: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'status[]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('canceled'),
              Type.Literal('terminated'),
              Type.Literal('active'),
              Type.Literal('incomplete'),
            ]),
            { examples: [['active', 'pending']] },
          ),
        ),
        'billing_entity_codes[]': Type.Optional(
          Type.Array(Type.String(), {
            examples: [['billing_entity_code_1', 'billing_entity_code_2']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        currency: Type.Optional(Type.String({ examples: ['EUR'] })),
        'billing_entity_codes[]': Type.Optional(
          Type.Array(Type.String(), {
            examples: [['billing_entity_code_1', 'billing_entity_code_2']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/wallets',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    tbValidator('json', CustomerWalletCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets/:code',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: Type.String({ examples: ['wallet-code'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:external_customer_id/wallets/:code',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: Type.String({ examples: ['wallet-code'] }),
      }),
    ),
    tbValidator('json', WalletUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:code',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: Type.String({ examples: ['wallet-code'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: Type.String({ examples: ['wallet-code'] }),
      }),
    ),
    tbValidator('json', WalletMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: Type.String({ examples: ['wallet-code'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: Type.String({ examples: ['wallet-code'] }),
      }),
    ),
    tbValidator('json', WalletMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata/:key',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: Type.String({ examples: ['wallet-code'] }),
        key: Type.String({ examples: ['external_id'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: Type.String({ examples: ['wallet-code'] }),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: Type.String({ examples: ['wallet-code'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([WalletAlertCreateInputSchema, WalletAlertBatchCreateInputSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: Type.String({ examples: ['wallet-code'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: Type.String({ examples: ['wallet-code'] }),
        code: Type.String({ examples: ['balance_threshold_alert'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: Type.String({ examples: ['wallet-code'] }),
        code: Type.String({ examples: ['balance_threshold_alert'] }),
      }),
    ),
    tbValidator('json', WalletAlertUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: Type.String({ examples: ['wallet-code'] }),
        code: Type.String({ examples: ['balance_threshold_alert'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/current_usage',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        external_subscription_id: Type.String({ examples: ['sub_1234567890'] }),
        apply_taxes: Type.Optional(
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
        charge_id: Type.Optional(
          Type.String({ format: 'uuid', examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        charge_code: Type.Optional(Type.String({ examples: ['storage'] })),
        billable_metric_code: Type.Optional(Type.String({ examples: ['storage'] })),
        group: Type.Optional(
          Type.Record(Type.String(), Type.String(), { examples: [{ cloud: 'aws' }] }),
        ),
        filter_by_charge_id: Type.Optional(
          Type.String({ format: 'uuid', examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        filter_by_charge_code: Type.Optional(Type.String({ examples: ['storage'] })),
        filter_by_group: Type.Optional(
          Type.Record(Type.String(), Type.String(), { examples: [{ cloud: 'aws' }] }),
        ),
        full_usage: Type.Optional(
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
        filter_by_presentation: Type.Optional(
          Type.String({ examples: ['["engineering", "operations"]'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/projected_usage',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        external_subscription_id: Type.String({ examples: ['sub_1234567890'] }),
        apply_taxes: Type.Optional(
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
        charge_id: Type.Optional(
          Type.String({ format: 'uuid', examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        charge_code: Type.Optional(Type.String({ examples: ['storage'] })),
        billable_metric_code: Type.Optional(Type.String({ examples: ['storage'] })),
        group: Type.Optional(
          Type.Record(Type.String(), Type.String(), { examples: [{ cloud: 'aws' }] }),
        ),
        filter_by_presentation: Type.Optional(
          Type.String({ examples: ['["engineering", "operations"]'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/past_usage',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        external_subscription_id: Type.String({ examples: ['sub_1234567890'] }),
        billable_metric_code: Type.Optional(Type.String({ examples: ['cpu'] })),
        periods_count: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/attributed_usage',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        external_subscription_id: Type.String({ examples: ['sub_1234567890'] }),
        group_by: Type.String({ examples: ['team'] }),
        filters: Type.Optional(
          Type.Record(Type.String(), Type.Union([Type.String(), Type.Array(Type.String())]), {
            examples: [{ department: 'rnd' }],
          }),
        ),
        from_datetime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2022-04-01T00:00:00Z'] }),
        ),
        to_datetime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2022-04-30T23:59:59Z'] }),
        ),
        'charge_codes[]': Type.Optional(Type.Array(Type.String(), { examples: [['tokens']] })),
        split_charge_code: Type.Optional(Type.String({ examples: ['tokens'] })),
        split_filters_offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 20000,
              () => 'must be <= 20000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search_term: Type.Optional(Type.String({ maxLength: 100, examples: ['eng'] })),
        basis: Type.Optional(
          Type.Union([Type.Literal('units'), Type.Literal('amount')], {
            examples: ['amount'],
            default: 'units',
          }),
        ),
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
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
  .post(
    '/customers/:external_customer_id/checkout_url',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/payment_methods',
    tbValidator(
      'param',
      Type.Object({
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:external_customer_id/payment_methods/:lago_id/set_as_default',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
        }),
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/payment_methods/:lago_id',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
        }),
        external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
