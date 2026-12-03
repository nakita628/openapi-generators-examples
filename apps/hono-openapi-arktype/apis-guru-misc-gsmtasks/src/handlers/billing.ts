import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'account?': 'string',
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': "'json' | 'xlsx'",
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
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
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': "'json' | 'xlsx'",
        'ordering?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?': "'draft' | 'confirmed' | 'overdue' | 'paid' | 'cancelled'",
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    validator('json', InvoiceSchema),
    validator(
      'form',
      type({
        account: type({
          'billing_email?': type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
          'billing_reference?': type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
          'billing_vat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          id: 'string.uuid',
          name: type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'registry_code?': type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
          slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
          'vatin?': type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
        }),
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
        id: 'string.uuid',
        items: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(InvoiceItemSchema).array(),
        ),
        paid_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        period: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).array(),
          )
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
        vat: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    validator('json', PatchedInvoiceSchema),
    validator(
      'form',
      type({
        'account?': type({
          'billing_email?': type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
          'billing_reference?': type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
          'billing_vat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          id: 'string.uuid',
          name: type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'registry_code?': type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
          slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
          'vatin?': type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
        }),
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
        'id?': 'string.uuid',
        'items?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(InvoiceItemSchema).array(),
        ),
        'paid_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'period?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).array(),
          )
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
        'vat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    validator('json', InvoiceSchema),
    validator(
      'form',
      type({
        account: type({
          'billing_email?': type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
          'billing_reference?': type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
          'billing_vat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          id: 'string.uuid',
          name: type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'registry_code?': type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
          slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
          'vatin?': type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
        }),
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
        id: 'string.uuid',
        items: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(InvoiceItemSchema).array(),
        ),
        paid_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        period: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).array(),
          )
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
        vat: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        'billable_account?': 'string',
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': "'json' | 'xlsx'",
        'invoice?': 'string',
        'ordering?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?': "'draft' | 'failed' | 'saved' | 'settled' | 'rejected' | 'retried' | 'cancelled'",
        'stripe_state?':
          "null | 'requires_payment_method' | 'requires_confirmation' | 'requires_capture' | 'requires_action' | 'processing' | 'succeeded' | 'canceled'",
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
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
      type({
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'customer?': 'string',
        'format?': "'json' | 'xlsx'",
        'invoice__account?': 'string',
        'ordering?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?':
          "'draft' | 'failed' | 'saved' | 'settled' | 'rejected' | 'voided' | 'refunded' | 'retried' | 'cancelled' | 'imported'",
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
