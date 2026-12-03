import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CurrencySchema,
  ApiErrorUnprocessableEntitySchema,
  CountrySchema,
  AppliedCouponsPaginatedSchema,
  AppliedCouponSchema,
  CreditNotesPaginatedSchema,
  CustomersPaginatedSchema,
  CustomerCreateInputSchema,
  CustomerSchema,
  InvoicesPaginatedSchema,
  PaymentsPaginatedSchema,
  PaymentRequestsPaginatedSchema,
  SubscriptionsPaginatedSchema,
  WalletsPaginatedSchema,
  CustomerWalletCreateInputSchema,
  WalletSchema,
  WalletUpdateInputSchema,
  WalletMetadataResponseSchema,
  WalletAlertsSchema,
  WalletAlertCreateInputSchema,
  WalletAlertBatchCreateInputSchema,
  WalletAlertSchema,
  WalletAlertUpdateInputSchema,
  CustomerUsageSchema,
  CustomerProjectedUsageSchema,
  CustomerPastUsageSchema,
  AttributedUsageSchema,
  ApiErrorAttributedUsageQueryLimitSchema,
  CustomerCheckoutUrlSchema,
  PaymentMethodsPaginatedSchema,
  PaymentMethodSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
  NotAllowedResponse,
} from '../components'

export const customersHandler = new Hono()
  .get(
    '/customers',
    describeRoute({
      tags: ['customers'],
      summary: 'List all customers',
      description: 'This endpoint retrieves all existing customers.',
      operationId: 'findAllCustomers',
      responses: {
        '200': {
          description: 'List of customers',
          content: { 'application/json': { schema: resolver(CustomersPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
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
  .post(
    '/customers',
    describeRoute({
      tags: ['customers'],
      summary: 'Create a customer',
      description:
        'This endpoint creates a customer. When a customer with the same `external_id` already exists, it is updated instead, and only the fields present in the payload are changed.',
      operationId: 'createCustomer',
      responses: {
        '200': {
          description: 'Customer created or updated',
          content: { 'application/json': { schema: resolver(CustomerSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', CustomerCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id',
    describeRoute({
      tags: ['customers'],
      summary: 'Retrieve a customer',
      description: 'This endpoint retrieves an existing customer.',
      operationId: 'findCustomer',
      responses: {
        '200': {
          description: 'Customer',
          content: { 'application/json': { schema: resolver(CustomerSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['customers'],
      summary: 'Delete a customer',
      description: 'This endpoint deletes an existing customer.',
      operationId: 'destroyCustomer',
      responses: {
        '200': {
          description: 'Customer deleted',
          content: { 'application/json': { schema: resolver(CustomerSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['customers', 'coupons'],
      summary: "List all customer's applied coupons",
      description: 'This endpoint is used to list all applied coupons for a customer.',
      operationId: 'findAllCustomerAppliedCoupons',
      responses: {
        '200': {
          description: 'Applied Coupons',
          content: { 'application/json': { schema: resolver(AppliedCouponsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['coupons', 'customers'],
      summary: 'Delete an applied coupon',
      description:
        'This endpoint is used to delete a specific coupon that has been applied to a customer.',
      operationId: 'deleteAppliedCoupon',
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(AppliedCouponSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['customers', 'credit_notes'],
      summary: "List all customer's credit notes",
      description: 'This endpoint lists all existing credit notes for a customer.',
      operationId: 'findAllCustomerCreditNotes',
      responses: {
        '200': {
          description: 'Credit notes',
          content: { 'application/json': { schema: resolver(CreditNotesPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['customers', 'invoices'],
      summary: "List all customer's invoices",
      description: 'This endpoint is used for retrieving all invoices of a customer.',
      operationId: 'findAllCustomerInvoices',
      responses: {
        '200': {
          description: 'Invoices',
          content: { 'application/json': { schema: resolver(InvoicesPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['customers', 'payments'],
      summary: "List all customer's payments",
      description: 'This endpoint is used to list all payments of a customer',
      operationId: 'findAllCustomerPayments',
      responses: {
        '200': {
          description: 'Payments',
          content: { 'application/json': { schema: resolver(PaymentsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['customers', 'payment_requests'],
      summary: "List all customer's payment requests",
      description: 'This endpoint is used to list all existing payment requests of a customer.',
      operationId: 'findAllCustomerPaymentRequests',
      responses: {
        '200': {
          description: 'Payment requests',
          content: { 'application/json': { schema: resolver(PaymentRequestsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['customers'],
      summary: 'Get a customer portal URL',
      description:
        'Retrieves an embeddable link for displaying a customer portal.\n\nThis endpoint allows you to fetch the URL that can be embedded to provide customers access to a dedicated portal.\n\nThe portal lets the customer update their information and top up their wallets, so when API key permissions are enabled, the API key needs the `write` permission on `customer`.',
      operationId: 'getCustomerPortalUrl',
      responses: {
        '200': {
          description: 'Portal URL',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  customer: z.object({
                    portal_url: z
                      .string()
                      .meta({
                        description: 'An embeddable link for displaying a customer portal',
                        examples: ['https://app.lago.com/customer-portal/1234567890'],
                      }),
                  }),
                }),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['customers', 'subscriptions'],
      summary: "List all customer's subscriptions",
      description: 'This endpoint retrieves all active subscriptions for a customer.',
      operationId: 'findAllCustomerSubscriptions',
      responses: {
        '200': {
          description: 'List of subscriptions',
          content: { 'application/json': { schema: resolver(SubscriptionsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['wallets'],
      summary: "List all customer's wallets",
      description: 'This endpoint is used to list all wallets with prepaid credits of a customer.',
      operationId: 'findAllCustomerWallets',
      responses: {
        '200': {
          description: 'Wallets',
          content: { 'application/json': { schema: resolver(WalletsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['wallets'],
      summary: 'Create a wallet',
      description:
        'This endpoint is used to create a wallet with prepaid credits. The customer comes from the path, so the body takes no `external_customer_id`.',
      operationId: 'createCustomerWallet',
      responses: {
        '200': {
          description: 'Wallet created',
          content: { 'application/json': { schema: resolver(WalletSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    validator('json', CustomerWalletCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets/:code',
    describeRoute({
      tags: ['wallets'],
      summary: 'Retrieve a wallet',
      description: 'This endpoint is used to retrieve an existing wallet with prepaid credits.',
      operationId: 'findCustomerWallet',
      responses: {
        '200': {
          description: 'Wallet',
          content: { 'application/json': { schema: resolver(WalletSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['wallets'],
      summary: 'Update a wallet',
      description:
        'This endpoint is used to update an existing wallet with prepaid credits. A terminated wallet cannot be updated and returns a `422` error.',
      operationId: 'updateCustomerWallet',
      responses: {
        '200': {
          description: 'Wallet updated',
          content: { 'application/json': { schema: resolver(WalletSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
    validator('json', WalletUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:code',
    describeRoute({
      tags: ['wallets'],
      summary: 'Terminate a wallet',
      description: 'This endpoint is used to terminate an existing wallet with prepaid credits.',
      operationId: 'destroyCustomerWallet',
      responses: {
        '200': {
          description: 'Wallet terminated',
          content: { 'application/json': { schema: resolver(WalletSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['wallets'],
      summary: 'Replace wallet metadata',
      description:
        'This endpoint replaces all existing metadata on a wallet with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
      operationId: 'replaceCustomerWalletMetadata',
      responses: {
        '200': {
          description: 'Wallet metadata replaced',
          content: { 'application/json': { schema: resolver(WalletMetadataResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
    validator('json', WalletMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    describeRoute({
      tags: ['wallets'],
      summary: 'Delete all wallet metadata',
      description: 'This endpoint removes all metadata from a wallet.',
      operationId: 'deleteAllCustomerWalletMetadata',
      responses: {
        '200': {
          description: 'Wallet metadata deleted',
          content: { 'application/json': { schema: resolver(WalletMetadataResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['wallets'],
      summary: 'Merge wallet metadata',
      description:
        'This endpoint merges the provided metadata with existing metadata on the wallet.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
      operationId: 'mergeCustomerWalletMetadata',
      responses: {
        '200': {
          description: 'Wallet metadata merged',
          content: { 'application/json': { schema: resolver(WalletMetadataResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
    validator('json', WalletMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata/:key',
    describeRoute({
      tags: ['wallets'],
      summary: 'Delete a metadata key',
      description: 'This endpoint removes a single metadata key from a wallet.',
      operationId: 'deleteCustomerWalletMetadataKey',
      responses: {
        '200': {
          description: 'Metadata key deleted',
          content: { 'application/json': { schema: resolver(WalletMetadataResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['wallets'],
      summary: 'List wallet alerts',
      description: 'This endpoint enables the retrieval of all alerts for a wallet.',
      operationId: 'getCustomerWalletAlerts',
      responses: {
        '200': {
          description: 'Wallet alerts',
          content: { 'application/json': { schema: resolver(WalletAlertsSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['wallets'],
      summary: 'Create wallet alert(s)',
      description:
        'This endpoint allows you to create new alerts for a wallet. Send a single alert object wrapped in `alert` key to create one alert, or an array of alert objects wrapped in `alerts` key to create multiple alerts atomically.',
      operationId: 'createCustomerWalletAlert',
      responses: {
        '200': {
          description: 'Wallet alert(s) created',
          content: {
            'application/json': {
              schema: resolver(z.xor([WalletAlertSchema, WalletAlertsSchema])),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
    validator('json', z.xor([WalletAlertCreateInputSchema, WalletAlertBatchCreateInputSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    describeRoute({
      tags: ['wallets'],
      summary: 'Delete all wallet alerts',
      description: 'This endpoint allows you to delete all alerts for a wallet.',
      operationId: 'deleteAllCustomerWalletAlerts',
      responses: {
        '200': { description: 'All wallet alerts deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['wallets'],
      summary: 'Retrieve a wallet alert',
      description: 'This endpoint enables the retrieval of a specific alert for a wallet.',
      operationId: 'getCustomerWalletAlert',
      responses: {
        '200': {
          description: 'Wallet alert',
          content: { 'application/json': { schema: resolver(WalletAlertSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['wallets'],
      summary: 'Update a wallet alert',
      description:
        'This endpoint allows you to update an existing alert for a wallet. A non-empty `thresholds` array replaces the whole set of thresholds on the alert. When `thresholds` is left out, or sent as an empty array, the thresholds already on the alert are kept. A threshold sent with a `code` it already had, and without `notify_on`, keeps the `notify_on` it had.',
      operationId: 'updateCustomerWalletAlert',
      responses: {
        '200': {
          description: 'Wallet alert updated',
          content: { 'application/json': { schema: resolver(WalletAlertSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
        code: z.string().meta({ examples: ['balance_threshold_alert'] }),
      }),
    ),
    validator('json', WalletAlertUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    describeRoute({
      tags: ['wallets'],
      summary: 'Delete a wallet alert',
      description: 'This endpoint allows you to delete an existing alert for a wallet.',
      operationId: 'deleteCustomerWalletAlert',
      responses: {
        '200': {
          description: 'Wallet alert deleted',
          content: { 'application/json': { schema: resolver(WalletAlertSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['customers'],
      summary: 'Retrieve customer current usage',
      description:
        'This endpoint enables the retrieval of the usage-based billing data for a customer within the current period.',
      operationId: 'findCustomerCurrentUsage',
      responses: {
        '200': {
          description: 'Customer usage',
          content: { 'application/json': { schema: resolver(CustomerUsageSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['customers'],
      summary: 'Retrieve customer current and projected usage',
      description:
        'This endpoint enables the retrieval of the usage-based billing data for a customer within the current period. It also returns the projected usage for the current period based on the current usage.',
      operationId: 'findCustomerProjectedUsage',
      responses: {
        '200': {
          description: 'Customer usage',
          content: { 'application/json': { schema: resolver(CustomerProjectedUsageSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['customers'],
      summary: 'Retrieve customer past usage',
      description:
        'This endpoint enables the retrieval of the usage-based billing data for a customer within past periods.',
      operationId: 'findAllCustomerPastUsage',
      responses: {
        '200': {
          description: 'Customer past usage',
          content: { 'application/json': { schema: resolver(CustomerPastUsageSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['customers'],
      summary: 'Retrieve customer attributed usage',
      description:
        'This endpoint retrieves the usage of an active subscription broken down by the values of a usage attribution type, one level of the account tree at a time. Only charges whose billable metric uses the `count_agg` or `sum_agg` aggregation and is not recurring are included. By default, the usage covers the current billing period, narrowed to its last 31 days when the period is longer.',
      operationId: 'findCustomerAttributedUsage',
      responses: {
        '200': {
          description: 'Customer attributed usage',
          content: { 'application/json': { schema: resolver(AttributedUsageSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': {
          description: 'Unprocessable entity error',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([ApiErrorUnprocessableEntitySchema, ApiErrorAttributedUsageQueryLimitSchema]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['customers'],
      summary: 'Generate a Customer Payment Provider Checkout URL',
      description: 'This endpoint regenerates the Payment Provider Checkout URL of a Customer.',
      operationId: 'generateCustomerCheckoutURL',
      responses: {
        '200': {
          description: 'Customer Checkout URL',
          content: {
            'application/json': {
              schema: resolver(z.object({ customer: CustomerCheckoutUrlSchema })),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['payment_methods'],
      summary: 'List all customer payment methods',
      description: 'This endpoint retrieves all payment methods of a customer.',
      operationId: 'findAllCustomersPaymentMethods',
      responses: {
        '200': {
          description: "List of customer's payment methods",
          content: { 'application/json': { schema: resolver(PaymentMethodsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['payment_methods'],
      operationId: 'paymentMethodSetAsDefault',
      summary: 'Set the payment method as default',
      description:
        "This endpoint sets a payment method as the customer's default one. It is the payment method Lago uses when a payment is triggered without an explicit one. Any other default payment method of the customer is unset.",
      responses: {
        '200': {
          description: 'Payment method set as default',
          content: { 'application/json': { schema: resolver(PaymentMethodSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['payment_methods'],
      summary: 'Delete a payment method',
      description: 'This endpoint deletes a specific payment method for a customer.',
      operationId: 'destroyPaymentMethod',
      responses: {
        '200': {
          description: 'Payment method deleted',
          content: { 'application/json': { schema: resolver(PaymentMethodSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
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
