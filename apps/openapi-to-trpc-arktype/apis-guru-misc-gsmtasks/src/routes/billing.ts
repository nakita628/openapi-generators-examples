import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BraintreeCustomerSchema,
  BraintreeTransactionSchema,
  InvoiceAccountSchema,
  InvoiceBillingMethodEnumSchema,
  InvoiceItemSchema,
  InvoiceSchema,
  InvoiceStateEnumSchema,
  PaginatedBraintreeCustomerListSchema,
  PaginatedBraintreeTransactionListSchema,
  PaginatedInvoiceListSchema,
  PaginatedStripePaymentListSchema,
  StripePaymentSchema,
} from '../components'

const t = initTRPC.create()

export const billingRouter = t.router({
  getBillingCustomers: t.procedure
    .input(
      type({
        'account?': 'string',
        'cursor?': 'number.integer',
        'format?': "'json' | 'xlsx'",
        'page_size?': 'number.integer',
      }),
    )
    .output(PaginatedBraintreeCustomerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingCustomers: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        account: 'string.url',
        'braintree_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
          ),
        ).or('null'),
        'company?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        id: 'string.uuid',
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'payment_method_nonce?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        ).or('null'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: 'string.url',
        'vat?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'website?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    )
    .output(BraintreeCustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingCustomersId: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(BraintreeCustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillingCustomersId: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        account: 'string.url',
        'braintree_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
          ),
        ).or('null'),
        'company?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'payment_method_nonce?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        ).or('null'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: 'string.url',
        'vat?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'website?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    )
    .output(BraintreeCustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBillingCustomersId: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        'account?': 'string.url',
        'braintree_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
          ),
        ).or('null'),
        'company?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'payment_method_nonce?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        ).or('null'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'),
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': 'string.url',
        'vat?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'website?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    )
    .output(BraintreeCustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingCustomersIdClientToken: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(BraintreeCustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingInvoices: t.procedure
    .input(
      type({
        'account?': 'string',
        'billing_method?': "'braintree' | 'invoice' | 'stripe'",
        'confirmed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'confirmed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'confirmed_at__gt?': 'string',
        'confirmed_at__gt_or_isnull?': 'string',
        'confirmed_at__gte?': 'string',
        'confirmed_at__gte_or_isnull?': 'string',
        'confirmed_at__lt?': 'string',
        'confirmed_at__lt_or_isnull?': 'string',
        'confirmed_at__lte?': 'string',
        'confirmed_at__lte_or_isnull?': 'string',
        'created_at?': 'string',
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': 'string',
        'created_at__gt_or_isnull?': 'string',
        'created_at__gte?': 'string',
        'created_at__gte_or_isnull?': 'string',
        'created_at__lt?': 'string',
        'created_at__lt_or_isnull?': 'string',
        'created_at__lte?': 'string',
        'created_at__lte_or_isnull?': 'string',
        'cursor?': 'number.integer',
        'format?': "'json' | 'xlsx'",
        'ordering?': 'string',
        'page_size?': 'number.integer',
        'state?': "'draft' | 'confirmed' | 'overdue' | 'paid' | 'cancelled'",
      }),
    )
    .output(PaginatedInvoiceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingInvoicesId: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillingInvoicesId: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        account: InvoiceAccountSchema,
        billing_method: InvoiceBillingMethodEnumSchema,
        confirmed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        confirmed_by: 'string.url',
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        currency: 'string',
        'due_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        items: type(InvoiceItemSchema).array(),
        paid_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        period: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .array()
          .describe('Indicates what period the price was calculated for'),
        pricing: 'string.uuid',
        state: InvoiceStateEnumSchema,
        total_no_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        total_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        total_with_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: 'string.url',
        vat: 'boolean',
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBillingInvoicesId: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        'account?': InvoiceAccountSchema,
        'billing_method?': InvoiceBillingMethodEnumSchema,
        'confirmed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'confirmed_by?': 'string.url',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'currency?': 'string',
        'due_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'items?': type(InvoiceItemSchema).array(),
        'paid_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'period?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .array()
          .describe('Indicates what period the price was calculated for'),
        'pricing?': 'string.uuid',
        'state?': InvoiceStateEnumSchema,
        'total_no_vat?': type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        'total_vat?': type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        'total_with_vat?': type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': 'string.url',
        'vat?': 'boolean',
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingInvoicesIdMarkAsPaid: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        account: InvoiceAccountSchema,
        billing_method: InvoiceBillingMethodEnumSchema,
        confirmed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        confirmed_by: 'string.url',
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        currency: 'string',
        'due_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        items: type(InvoiceItemSchema).array(),
        paid_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        period: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .array()
          .describe('Indicates what period the price was calculated for'),
        pricing: 'string.uuid',
        state: InvoiceStateEnumSchema,
        total_no_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        total_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        total_with_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: 'string.url',
        vat: 'boolean',
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingStripePayments: t.procedure
    .input(
      type({
        'billable_account?': 'string',
        'cursor?': 'number.integer',
        'format?': "'json' | 'xlsx'",
        'invoice?': 'string',
        'ordering?': 'string',
        'page_size?': 'number.integer',
        'state?': "'draft' | 'failed' | 'saved' | 'settled' | 'rejected' | 'retried' | 'cancelled'",
        'stripe_state?':
          "null | 'requires_payment_method' | 'requires_confirmation' | 'requires_capture' | 'requires_action' | 'processing' | 'succeeded' | 'canceled'",
      }),
    )
    .output(PaginatedStripePaymentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingStripePaymentsId: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(StripePaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingTransactions: t.procedure
    .input(
      type({
        'cursor?': 'number.integer',
        'customer?': 'string',
        'format?': "'json' | 'xlsx'",
        'invoice__account?': 'string',
        'ordering?': 'string',
        'page_size?': 'number.integer',
        'state?':
          "'draft' | 'failed' | 'saved' | 'settled' | 'rejected' | 'voided' | 'refunded' | 'retried' | 'cancelled' | 'imported'",
      }),
    )
    .output(PaginatedBraintreeTransactionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingTransactionsId: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(BraintreeTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
