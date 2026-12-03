import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomersPaginatedSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          'zipcodes[]': Type.Optional(
            Type.Array(Type.String(), { examples: [['10115', '75001']] }),
          ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CustomerSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(CustomerCreateInputSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CustomerSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CustomerSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppliedCouponsPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppliedCouponSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          applied_coupon_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditNotesPaginatedSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          issuing_date_from: Type.Optional(
            Type.String({ format: 'date', examples: ['2022-07-08'] }),
          ),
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
            Type.Union([
              Type.Literal('available'),
              Type.Literal('consumed'),
              Type.Literal('voided'),
            ]),
          ),
          refund_status: Type.Optional(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('succeeded'),
              Type.Literal('failed'),
            ]),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoicesPaginatedSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          issuing_date_from: Type.Optional(
            Type.String({ format: 'date', examples: ['2022-07-08'] }),
          ),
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
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('failed'),
              Type.Literal('succeeded'),
            ]),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentsPaginatedSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentRequestsPaginatedSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
            Type.Union(
              [Type.Literal('pending'), Type.Literal('failed'), Type.Literal('succeeded')],
              { examples: ['pending'] },
            ),
          ),
          'billing_entity_codes[]': Type.Optional(
            Type.Array(Type.String(), {
              examples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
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
                toStandardSchemaV1(
                  Type.Object({
                    customer: Type.Object({
                      portal_url: Type.String({
                        description: 'An embeddable link for displaying a customer portal',
                        examples: ['https://app.lago.com/customer-portal/1234567890'],
                      }),
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionsPaginatedSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WalletsPaginatedSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WalletSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomerWalletCreateInputSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WalletSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          code: Type.String({ examples: ['wallet-code'] }),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WalletSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          code: Type.String({ examples: ['wallet-code'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WalletUpdateInputSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WalletSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          code: Type.String({ examples: ['wallet-code'] }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WalletMetadataResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          wallet_code: Type.String({ examples: ['wallet-code'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WalletMetadataResponseSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WalletMetadataResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          wallet_code: Type.String({ examples: ['wallet-code'] }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WalletMetadataResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          wallet_code: Type.String({ examples: ['wallet-code'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WalletMetadataResponseSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WalletMetadataResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          wallet_code: Type.String({ examples: ['wallet-code'] }),
          key: Type.String({ examples: ['external_id'] }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WalletAlertsSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          wallet_code: Type.String({ examples: ['wallet-code'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(Type.Union([WalletAlertSchema, WalletAlertsSchema])),
              ),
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
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          wallet_code: Type.String({ examples: ['wallet-code'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([WalletAlertCreateInputSchema, WalletAlertBatchCreateInputSchema]),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          wallet_code: Type.String({ examples: ['wallet-code'] }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WalletAlertSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          wallet_code: Type.String({ examples: ['wallet-code'] }),
          code: Type.String({ examples: ['balance_threshold_alert'] }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WalletAlertSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          wallet_code: Type.String({ examples: ['wallet-code'] }),
          code: Type.String({ examples: ['balance_threshold_alert'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WalletAlertUpdateInputSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WalletAlertSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          wallet_code: Type.String({ examples: ['wallet-code'] }),
          code: Type.String({ examples: ['balance_threshold_alert'] }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomerUsageSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomerProjectedUsageSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomerPastUsageSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributedUsageSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': {
          description: 'Unprocessable entity error',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    ApiErrorUnprocessableEntitySchema,
                    ApiErrorAttributedUsageQueryLimitSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ customer: CustomerCheckoutUrlSchema })),
              ),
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
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentMethodsPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentMethodSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentMethodSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          external_customer_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
