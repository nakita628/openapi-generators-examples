import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BraintreeCustomerSchema,
  InvoiceSchema,
  InvoiceBillingMethodEnumSchema,
  InvoiceItemSchema,
  InvoiceStateEnumSchema,
  PatchedBraintreeCustomerSchema,
  PatchedInvoiceSchema,
} from '../components'

export const billingHandler = new Hono()
  .get(
    '/billing/customers/',
    sValidator(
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
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', BraintreeCustomerSchema),
    sValidator('form', BraintreeCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/customers/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing/customers/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', BraintreeCustomerSchema),
    sValidator('form', BraintreeCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/billing/customers/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', PatchedBraintreeCustomerSchema),
    sValidator('form', PatchedBraintreeCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/customers/:id/client_token/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/invoices/',
    sValidator(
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
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing/invoices/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', InvoiceSchema),
    sValidator(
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
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', PatchedInvoiceSchema),
    sValidator(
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
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', InvoiceSchema),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/transactions/',
    sValidator(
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
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
