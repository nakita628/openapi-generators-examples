import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          external_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          'account_type[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['customer', 'partner'])),
            ),
            v.metadata({ examples: [['customer', 'partner']] }),
          ),
          'billing_entity_codes[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
          ),
          search_term: v.pipe(v.string(), v.metadata({ examples: ['John Doe'] })),
          'countries[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CountrySchema),
            ),
            v.metadata({ examples: [['US', 'FR']] }),
          ),
          'states[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['CA', 'Paris']] }),
          ),
          'zipcodes[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['10115', '75001']] }),
          ),
          'currencies[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CurrencySchema),
            ),
            v.metadata({ examples: [['USD', 'EUR']] }),
          ),
          has_tax_identification_number: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
          'metadata[key]': v.pipe(v.string(), v.metadata({ examples: ['value'] })),
          customer_type: v.pipe(
            v.picklist(['company', 'individual']),
            v.metadata({ examples: ['company'] }),
          ),
          has_customer_type: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          status: v.pipe(
            v.picklist(['active', 'terminated']),
            v.metadata({ examples: ['active'] }),
          ),
          'coupon_code[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] }),
          ),
        }),
      ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        applied_coupon_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          issuing_date_from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2022-07-08'] }),
          ),
          issuing_date_to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2022-08-09'] }),
          ),
          search_term: v.pipe(v.string(), v.metadata({ examples: ['Jane'] })),
          currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
          reason: v.picklist([
            'product_unsatisfactory',
            'order_change',
            'order_cancellation',
            'fraudulent_charge',
            'duplicated_charge',
            'other',
          ]),
          credit_status: v.picklist(['available', 'consumed', 'voided']),
          refund_status: v.picklist(['pending', 'succeeded', 'failed']),
          invoice_number: v.pipe(v.string(), v.metadata({ examples: ['INV-001-002'] })),
          purchase_order_number: v.pipe(v.string(), v.metadata({ examples: ['PO-123'] })),
          amount_from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [9000] }),
          ),
          amount_to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [100000] }),
          ),
          'types[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['credit', 'refund', 'offset'])),
            ),
            v.metadata({ examples: [['credit', 'refund']] }),
          ),
          self_billed: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
          'billing_entity_codes[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
          ),
        }),
      ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          amount_from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [9000] }),
          ),
          amount_to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [100000] }),
          ),
          issuing_date_from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2022-07-08'] }),
          ),
          issuing_date_to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2022-08-09'] }),
          ),
          status: v.picklist(['draft', 'finalized', 'failed', 'pending', 'voided']),
          'statuses[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['draft', 'finalized', 'failed', 'pending', 'voided'])),
          ),
          payment_status: v.picklist(['pending', 'failed', 'succeeded']),
          'payment_statuses[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['pending', 'failed', 'succeeded'])),
          ),
          payment_overdue: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
          search_term: v.pipe(v.string(), v.metadata({ examples: ['Jane'] })),
          payment_dispute_lost: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
          invoice_type: v.picklist([
            'subscription',
            'add_on',
            'credit',
            'one_off',
            'advance_charges',
            'progressive_billing',
          ]),
          self_billed: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
          currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
          partially_paid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
          'settlements[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['payment', 'credit_note'])),
            ),
            v.metadata({ examples: [['payment', 'credit_note']] }),
          ),
          'billing_entity_codes[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['acme_corp', 'foo_bar']] }),
          ),
          'metadata[key]': v.pipe(v.string(), v.metadata({ examples: ['someValue'] })),
          purchase_order_number: v.pipe(v.string(), v.metadata({ examples: ['PO-123'] })),
        }),
      ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          invoice_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
        }),
      ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
          payment_status: v.pipe(
            v.picklist(['pending', 'failed', 'succeeded']),
            v.metadata({ examples: ['pending'] }),
          ),
          'billing_entity_codes[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
          ),
        }),
      ),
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
                v.object({
                  customer: v.object({
                    portal_url: v.pipe(
                      v.string(),
                      v.description('An embeddable link for displaying a customer portal'),
                      v.metadata({ examples: ['https://app.lago.com/customer-portal/1234567890'] }),
                    ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
          external_id: v.pipe(v.string(), v.metadata({ examples: ['subscription_premium'] })),
          plan_code: v.pipe(v.string(), v.metadata({ examples: ['premium'] })),
          overridden: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
          'status[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['pending', 'canceled', 'terminated', 'active', 'incomplete'])),
            ),
            v.metadata({ examples: [['active', 'pending']] }),
          ),
          'billing_entity_codes[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
          ),
        }),
      ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
          'billing_entity_codes[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
          ),
        }),
      ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
        key: v.pipe(v.string(), v.metadata({ examples: ['external_id'] })),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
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
              schema: resolver(v.union([WalletAlertSchema, WalletAlertsSchema])),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
      }),
    ),
    validator('json', v.union([WalletAlertCreateInputSchema, WalletAlertBatchCreateInputSchema])),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
        code: v.pipe(v.string(), v.metadata({ examples: ['balance_threshold_alert'] })),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
        code: v.pipe(v.string(), v.metadata({ examples: ['balance_threshold_alert'] })),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
        code: v.pipe(v.string(), v.metadata({ examples: ['balance_threshold_alert'] })),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        external_subscription_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        apply_taxes: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
        charge_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
        ),
        charge_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['storage'] }))),
        billable_metric_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['storage'] }))),
        group: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ examples: [{ cloud: 'aws' }] })),
        ),
        filter_by_charge_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
        ),
        filter_by_charge_code: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['storage'] })),
        ),
        filter_by_group: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ examples: [{ cloud: 'aws' }] })),
        ),
        full_usage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [true] }),
        ),
        filter_by_presentation: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['["engineering", "operations"]'] })),
        ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        external_subscription_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        apply_taxes: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
        charge_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
        ),
        charge_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['storage'] }))),
        billable_metric_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['storage'] }))),
        group: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ examples: [{ cloud: 'aws' }] })),
        ),
        filter_by_presentation: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['["engineering", "operations"]'] })),
        ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        external_subscription_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        billable_metric_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['cpu'] }))),
        periods_count: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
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
                v.union([
                  ApiErrorUnprocessableEntitySchema,
                  ApiErrorAttributedUsageQueryLimitSchema,
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        external_subscription_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        group_by: v.pipe(v.string(), v.metadata({ examples: ['team'] })),
        filters: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            ),
            v.metadata({ examples: [{ department: 'rnd' }] }),
          ),
        ),
        from_datetime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-04-01T00:00:00Z'] }),
          ),
        ),
        to_datetime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-04-30T23:59:59Z'] }),
          ),
        ),
        'charge_codes[]': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['tokens']] }),
          ),
        ),
        split_charge_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tokens'] }))),
        split_filters_offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 20000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(20000),
            ),
            '0',
          ),
          v.metadata({ examples: [10], default: 0 }),
        ),
        search_term: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.metadata({ examples: ['eng'] })),
        ),
        basis: v.pipe(
          v.optional(v.picklist(['units', 'amount']), 'units'),
          v.metadata({ examples: ['amount'] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.pipe(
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
            '50',
          ),
          v.metadata({ examples: [20], default: 50 }),
        ),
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
              schema: resolver(v.object({ customer: CustomerCheckoutUrlSchema })),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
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
      v.object({
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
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
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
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
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        external_customer_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
