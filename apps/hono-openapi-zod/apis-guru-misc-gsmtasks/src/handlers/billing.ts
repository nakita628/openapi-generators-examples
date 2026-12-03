import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BraintreeCustomerSchema,
  BraintreeTransactionSchema,
  InvoiceSchema,
  InvoiceBillingMethodEnumSchema,
  InvoiceItemSchema,
  InvoiceStateEnumSchema,
  PaginatedBraintreeCustomerListSchema,
  PaginatedBraintreeTransactionListSchema,
  PaginatedInvoiceListSchema,
  PaginatedStripePaymentListSchema,
  PatchedBraintreeCustomerSchema,
  PatchedInvoiceSchema,
  StripePaymentSchema,
} from '../components'

export const billingHandler = new Hono()
  .get(
    '/billing/customers/',
    describeRoute({
      operationId: 'billing_customers_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedBraintreeCustomerListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedBraintreeCustomerListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator(
      'query',
      z.object({
        account: z.string().exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/customers/',
    describeRoute({
      operationId: 'billing_customers_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(BraintreeCustomerSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(BraintreeCustomerSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', BraintreeCustomerSchema),
    validator('form', BraintreeCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/customers/:id/',
    describeRoute({
      operationId: 'billing_customers_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(BraintreeCustomerSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(BraintreeCustomerSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing/customers/:id/',
    describeRoute({
      operationId: 'billing_customers_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(BraintreeCustomerSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(BraintreeCustomerSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', BraintreeCustomerSchema),
    validator('form', BraintreeCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/billing/customers/:id/',
    describeRoute({
      operationId: 'billing_customers_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(BraintreeCustomerSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(BraintreeCustomerSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PatchedBraintreeCustomerSchema),
    validator('form', PatchedBraintreeCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/customers/:id/client_token/',
    describeRoute({
      operationId: 'billing_customers_client_token_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(BraintreeCustomerSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(BraintreeCustomerSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/invoices/',
    describeRoute({
      operationId: 'billing_invoices_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PaginatedInvoiceListSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PaginatedInvoiceListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator(
      'query',
      z.object({
        account: z.string().exactOptional(),
        billing_method: z.enum(['braintree', 'invoice', 'stripe']).exactOptional(),
        confirmed_at__date: z.iso.date().exactOptional(),
        confirmed_at__date_or_isnull: z.iso.date().exactOptional(),
        confirmed_at__gt: z.string().exactOptional(),
        confirmed_at__gt_or_isnull: z.string().exactOptional(),
        confirmed_at__gte: z.string().exactOptional(),
        confirmed_at__gte_or_isnull: z.string().exactOptional(),
        confirmed_at__lt: z.string().exactOptional(),
        confirmed_at__lt_or_isnull: z.string().exactOptional(),
        confirmed_at__lte: z.string().exactOptional(),
        confirmed_at__lte_or_isnull: z.string().exactOptional(),
        created_at: z.string().exactOptional(),
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        state: z.enum(['draft', 'confirmed', 'overdue', 'paid', 'cancelled']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/invoices/:id/',
    describeRoute({
      operationId: 'billing_invoices_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(InvoiceSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(InvoiceSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing/invoices/:id/',
    describeRoute({
      operationId: 'billing_invoices_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(InvoiceSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(InvoiceSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', InvoiceSchema),
    validator(
      'form',
      z.object({
        account: z
          .object({
            billing_email: z.email().max(254).exactOptional(),
            billing_reference: z.string().max(20).exactOptional(),
            billing_vat: z.stringbool().exactOptional(),
            id: z.uuid().meta({ readOnly: true }),
            name: z.string().max(100),
            registry_code: z.string().max(20).exactOptional(),
            slug: z
              .string()
              .regex(/^[-a-zA-Z0-9_]+$/)
              .meta({ readOnly: true }),
            vatin: z.string().max(20).exactOptional(),
          })
          .meta({ readOnly: true }),
        billing_method: InvoiceBillingMethodEnumSchema.meta({ readOnly: true }),
        confirmed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        confirmed_by: z.url().meta({ readOnly: true }),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        currency: z.string().meta({ readOnly: true }),
        due_date: z.iso.date().nullable().exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(InvoiceItemSchema),
          )
          .meta({ readOnly: true }),
        paid_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        period: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.iso.date()),
          )
          .meta({
            description: 'Indicates what period the price was calculated for',
            readOnly: true,
          }),
        pricing: z.uuid().meta({ readOnly: true }),
        state: InvoiceStateEnumSchema.meta({ readOnly: true }),
        total_no_vat: z
          .string()
          .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
          .meta({ readOnly: true }),
        total_vat: z
          .string()
          .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
          .meta({ readOnly: true }),
        total_with_vat: z
          .string()
          .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
          .meta({ readOnly: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        vat: z.stringbool().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/billing/invoices/:id/',
    describeRoute({
      operationId: 'billing_invoices_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(InvoiceSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(InvoiceSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PatchedInvoiceSchema),
    validator(
      'form',
      z.object({
        account: z
          .object({
            billing_email: z.email().max(254).exactOptional(),
            billing_reference: z.string().max(20).exactOptional(),
            billing_vat: z.stringbool().exactOptional(),
            id: z.uuid().meta({ readOnly: true }),
            name: z.string().max(100),
            registry_code: z.string().max(20).exactOptional(),
            slug: z
              .string()
              .regex(/^[-a-zA-Z0-9_]+$/)
              .meta({ readOnly: true }),
            vatin: z.string().max(20).exactOptional(),
          })
          .meta({ readOnly: true })
          .exactOptional(),
        billing_method: InvoiceBillingMethodEnumSchema.meta({ readOnly: true }).exactOptional(),
        confirmed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        confirmed_by: z.url().meta({ readOnly: true }).exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        currency: z.string().meta({ readOnly: true }).exactOptional(),
        due_date: z.iso.date().nullable().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(InvoiceItemSchema),
          )
          .meta({ readOnly: true })
          .exactOptional(),
        paid_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        period: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.iso.date()),
          )
          .meta({
            description: 'Indicates what period the price was calculated for',
            readOnly: true,
          })
          .exactOptional(),
        pricing: z.uuid().meta({ readOnly: true }).exactOptional(),
        state: InvoiceStateEnumSchema.meta({ readOnly: true }).exactOptional(),
        total_no_vat: z
          .string()
          .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
          .meta({ readOnly: true })
          .exactOptional(),
        total_vat: z
          .string()
          .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
          .meta({ readOnly: true })
          .exactOptional(),
        total_with_vat: z
          .string()
          .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
          .meta({ readOnly: true })
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vat: z.stringbool().meta({ readOnly: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/invoices/:id/mark_as_paid/',
    describeRoute({
      operationId: 'billing_invoices_mark_as_paid_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(InvoiceSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(InvoiceSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', InvoiceSchema),
    validator(
      'form',
      z.object({
        account: z
          .object({
            billing_email: z.email().max(254).exactOptional(),
            billing_reference: z.string().max(20).exactOptional(),
            billing_vat: z.stringbool().exactOptional(),
            id: z.uuid().meta({ readOnly: true }),
            name: z.string().max(100),
            registry_code: z.string().max(20).exactOptional(),
            slug: z
              .string()
              .regex(/^[-a-zA-Z0-9_]+$/)
              .meta({ readOnly: true }),
            vatin: z.string().max(20).exactOptional(),
          })
          .meta({ readOnly: true }),
        billing_method: InvoiceBillingMethodEnumSchema.meta({ readOnly: true }),
        confirmed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        confirmed_by: z.url().meta({ readOnly: true }),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        currency: z.string().meta({ readOnly: true }),
        due_date: z.iso.date().nullable().exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(InvoiceItemSchema),
          )
          .meta({ readOnly: true }),
        paid_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        period: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.iso.date()),
          )
          .meta({
            description: 'Indicates what period the price was calculated for',
            readOnly: true,
          }),
        pricing: z.uuid().meta({ readOnly: true }),
        state: InvoiceStateEnumSchema.meta({ readOnly: true }),
        total_no_vat: z
          .string()
          .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
          .meta({ readOnly: true }),
        total_vat: z
          .string()
          .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
          .meta({ readOnly: true }),
        total_with_vat: z
          .string()
          .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
          .meta({ readOnly: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        vat: z.stringbool().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/stripe_payments/',
    describeRoute({
      operationId: 'billing_stripe_payments_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedStripePaymentListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedStripePaymentListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator(
      'query',
      z.object({
        billable_account: z.string().exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        invoice: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        state: z
          .enum(['draft', 'failed', 'saved', 'settled', 'rejected', 'retried', 'cancelled'])
          .exactOptional(),
        stripe_state: z
          .union([
            z.literal(null),
            z.literal('requires_payment_method'),
            z.literal('requires_confirmation'),
            z.literal('requires_capture'),
            z.literal('requires_action'),
            z.literal('processing'),
            z.literal('succeeded'),
            z.literal('canceled'),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/stripe_payments/:id/',
    describeRoute({
      operationId: 'billing_stripe_payments_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(StripePaymentSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(StripePaymentSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/transactions/',
    describeRoute({
      operationId: 'billing_transactions_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedBraintreeTransactionListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedBraintreeTransactionListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator(
      'query',
      z.object({
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        customer: z.string().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        invoice__account: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        state: z
          .enum([
            'draft',
            'failed',
            'saved',
            'settled',
            'rejected',
            'voided',
            'refunded',
            'retried',
            'cancelled',
            'imported',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/transactions/:id/',
    describeRoute({
      operationId: 'billing_transactions_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(BraintreeTransactionSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(BraintreeTransactionSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['billing'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
