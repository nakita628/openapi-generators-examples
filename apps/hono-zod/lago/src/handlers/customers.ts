import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
        external_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        'account_type[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['customer', 'partner'])),
          )
          .meta({ examples: [['customer', 'partner']] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['John Doe'] })
          .exactOptional(),
        'countries[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CountrySchema),
          )
          .meta({ examples: [['US', 'FR']] })
          .exactOptional(),
        'states[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['CA', 'Paris']] })
          .exactOptional(),
        'zipcodes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['10115', '75001']] })
          .exactOptional(),
        'currencies[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CurrencySchema),
          )
          .meta({ examples: [['USD', 'EUR']] })
          .exactOptional(),
        has_tax_identification_number: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'metadata[key]': z
          .string()
          .meta({ examples: ['value'] })
          .exactOptional(),
        customer_type: z
          .enum(['company', 'individual'])
          .meta({ examples: ['company'] })
          .exactOptional(),
        has_customer_type: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/customers', sValidator('json', CustomerCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/:external_customer_id',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/applied_coupons',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        status: z
          .enum(['active', 'terminated'])
          .meta({ examples: ['active'] })
          .exactOptional(),
        'coupon_code[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/applied_coupons/:applied_coupon_id',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        applied_coupon_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/credit_notes',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        issuing_date_from: z.iso
          .date()
          .meta({ examples: ['2022-07-08'] })
          .exactOptional(),
        issuing_date_to: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['Jane'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        reason: z
          .enum([
            'product_unsatisfactory',
            'order_change',
            'order_cancellation',
            'fraudulent_charge',
            'duplicated_charge',
            'other',
          ])
          .exactOptional(),
        credit_status: z.enum(['available', 'consumed', 'voided']).exactOptional(),
        refund_status: z.enum(['pending', 'succeeded', 'failed']).exactOptional(),
        invoice_number: z
          .string()
          .meta({ examples: ['INV-001-002'] })
          .exactOptional(),
        purchase_order_number: z
          .string()
          .meta({ examples: ['PO-123'] })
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
        'types[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['credit', 'refund', 'offset'])),
          )
          .meta({ examples: [['credit', 'refund']] })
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
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/invoices',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        payment_dispute_lost: z
          .stringbool()
          .meta({ examples: [true] })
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
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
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
  .get(
    '/customers/:external_customer_id/payments',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        invoice_id: z
          .uuid()
          .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/payment_requests',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        payment_status: z
          .enum(['pending', 'failed', 'succeeded'])
          .meta({ examples: ['pending'] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/portal_url',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/subscriptions',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ examples: ['subscription_premium'] })
          .exactOptional(),
        plan_code: z
          .string()
          .meta({ examples: ['premium'] })
          .exactOptional(),
        overridden: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['pending', 'canceled', 'terminated', 'active', 'incomplete'])),
          )
          .meta({ examples: [['active', 'pending']] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/wallets',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    sValidator('json', CustomerWalletCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets/:code',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:external_customer_id/wallets/:code',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
    sValidator('json', WalletUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:code',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
    sValidator('json', WalletMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
    sValidator('json', WalletMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata/:key',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
        key: z.string().meta({ examples: ['external_id'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
    sValidator('json', z.xor([WalletAlertCreateInputSchema, WalletAlertBatchCreateInputSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
        code: z.string().meta({ examples: ['balance_threshold_alert'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
        code: z.string().meta({ examples: ['balance_threshold_alert'] }),
      }),
    ),
    sValidator('json', WalletAlertUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
        code: z.string().meta({ examples: ['balance_threshold_alert'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/current_usage',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
        apply_taxes: z
          .stringbool()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        charge_id: z
          .uuid()
          .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
          .exactOptional(),
        charge_code: z
          .string()
          .meta({ examples: ['storage'] })
          .exactOptional(),
        billable_metric_code: z
          .string()
          .meta({ examples: ['storage'] })
          .exactOptional(),
        group: z
          .record(z.string(), z.string())
          .meta({ examples: [{ cloud: 'aws' }] })
          .exactOptional(),
        filter_by_charge_id: z
          .uuid()
          .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
          .exactOptional(),
        filter_by_charge_code: z
          .string()
          .meta({ examples: ['storage'] })
          .exactOptional(),
        filter_by_group: z
          .record(z.string(), z.string())
          .meta({ examples: [{ cloud: 'aws' }] })
          .exactOptional(),
        full_usage: z
          .stringbool()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
        filter_by_presentation: z
          .string()
          .meta({ examples: ['["engineering", "operations"]'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/projected_usage',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
        apply_taxes: z
          .stringbool()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        charge_id: z
          .uuid()
          .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
          .exactOptional(),
        charge_code: z
          .string()
          .meta({ examples: ['storage'] })
          .exactOptional(),
        billable_metric_code: z
          .string()
          .meta({ examples: ['storage'] })
          .exactOptional(),
        group: z
          .record(z.string(), z.string())
          .meta({ examples: [{ cloud: 'aws' }] })
          .exactOptional(),
        filter_by_presentation: z
          .string()
          .meta({ examples: ['["engineering", "operations"]'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/past_usage',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
        external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
        billable_metric_code: z
          .string()
          .meta({ examples: ['cpu'] })
          .exactOptional(),
        periods_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/attributed_usage',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
        group_by: z.string().meta({ examples: ['team'] }),
        filters: z
          .record(
            z.string(),
            z.union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ]),
          )
          .meta({ examples: [{ department: 'rnd' }] })
          .exactOptional(),
        from_datetime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-04-01T00:00:00Z'] })
          .exactOptional(),
        to_datetime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-04-30T23:59:59Z'] })
          .exactOptional(),
        'charge_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['tokens']] })
          .exactOptional(),
        split_charge_code: z
          .string()
          .meta({ examples: ['tokens'] })
          .exactOptional(),
        split_filters_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(20000),
          )
          .default(0)
          .meta({ examples: [10] })
          .exactOptional(),
        search_term: z
          .string()
          .max(100)
          .meta({ examples: ['eng'] })
          .exactOptional(),
        basis: z
          .enum(['units', 'amount'])
          .default('units')
          .meta({ examples: ['amount'] })
          .exactOptional(),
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
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/checkout_url',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/payment_methods',
    sValidator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:external_customer_id/payment_methods/:lago_id/set_as_default',
    sValidator(
      'param',
      z.object({
        lago_id: z.uuid().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/payment_methods/:lago_id',
    sValidator(
      'param',
      z.object({
        lago_id: z.uuid().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
