import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        account: Type.Optional(Type.String()),
        cursor: Type.Optional(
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
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        page_size: Type.Optional(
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
    '/billing/customers/',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', BraintreeCustomerSchema),
    tbValidator('form', BraintreeCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/customers/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing/customers/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', BraintreeCustomerSchema),
    tbValidator('form', BraintreeCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/billing/customers/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', PatchedBraintreeCustomerSchema),
    tbValidator('form', PatchedBraintreeCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/customers/:id/client_token/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/invoices/',
    tbValidator(
      'query',
      Type.Object({
        account: Type.Optional(Type.String()),
        billing_method: Type.Optional(
          Type.Union([Type.Literal('braintree'), Type.Literal('invoice'), Type.Literal('stripe')]),
        ),
        confirmed_at__date: Type.Optional(Type.String({ format: 'date' })),
        confirmed_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        confirmed_at__gt: Type.Optional(Type.String()),
        confirmed_at__gt_or_isnull: Type.Optional(Type.String()),
        confirmed_at__gte: Type.Optional(Type.String()),
        confirmed_at__gte_or_isnull: Type.Optional(Type.String()),
        confirmed_at__lt: Type.Optional(Type.String()),
        confirmed_at__lt_or_isnull: Type.Optional(Type.String()),
        confirmed_at__lte: Type.Optional(Type.String()),
        confirmed_at__lte_or_isnull: Type.Optional(Type.String()),
        created_at: Type.Optional(Type.String()),
        created_at__date: Type.Optional(Type.String({ format: 'date' })),
        created_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        created_at__gt: Type.Optional(Type.String()),
        created_at__gt_or_isnull: Type.Optional(Type.String()),
        created_at__gte: Type.Optional(Type.String()),
        created_at__gte_or_isnull: Type.Optional(Type.String()),
        created_at__lt: Type.Optional(Type.String()),
        created_at__lt_or_isnull: Type.Optional(Type.String()),
        created_at__lte: Type.Optional(Type.String()),
        created_at__lte_or_isnull: Type.Optional(Type.String()),
        cursor: Type.Optional(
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
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        ordering: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
        state: Type.Optional(
          Type.Union([
            Type.Literal('draft'),
            Type.Literal('confirmed'),
            Type.Literal('overdue'),
            Type.Literal('paid'),
            Type.Literal('cancelled'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/invoices/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing/invoices/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', InvoiceSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.Object({
          billing_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
          billing_reference: Type.Optional(Type.String({ maxLength: 20 })),
          billing_vat: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          id: Type.String({ format: 'uuid', readOnly: true }),
          name: Type.String({ maxLength: 100 }),
          registry_code: Type.Optional(Type.String({ maxLength: 20 })),
          slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true }),
          vatin: Type.Optional(Type.String({ maxLength: 20 })),
        }),
        billing_method: InvoiceBillingMethodEnumSchema,
        confirmed_at: Type.String({ format: 'date-time', readOnly: true }),
        confirmed_by: Type.String({ format: 'uri', readOnly: true }),
        created_at: Type.String({ format: 'date-time', readOnly: true }),
        currency: Type.String({ readOnly: true }),
        due_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
        id: Type.String({ format: 'uuid', readOnly: true }),
        items: Type.Array(InvoiceItemSchema, { readOnly: true }),
        paid_at: Type.String({ format: 'date-time', readOnly: true }),
        period: Type.Array(Type.String({ format: 'date' }), {
          description: 'Indicates what period the price was calculated for',
          readOnly: true,
        }),
        pricing: Type.String({ format: 'uuid', readOnly: true }),
        state: InvoiceStateEnumSchema,
        total_no_vat: Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
        total_vat: Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
        total_with_vat: Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
        updated_at: Type.String({ format: 'date-time', readOnly: true }),
        url: Type.String({ format: 'uri', readOnly: true }),
        vat: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/billing/invoices/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', PatchedInvoiceSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.Optional(
          Type.Object({
            billing_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
            billing_reference: Type.Optional(Type.String({ maxLength: 20 })),
            billing_vat: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            id: Type.String({ format: 'uuid', readOnly: true }),
            name: Type.String({ maxLength: 100 }),
            registry_code: Type.Optional(Type.String({ maxLength: 20 })),
            slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true }),
            vatin: Type.Optional(Type.String({ maxLength: 20 })),
          }),
        ),
        billing_method: Type.Optional(InvoiceBillingMethodEnumSchema),
        confirmed_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        confirmed_by: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
        created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        currency: Type.Optional(Type.String({ readOnly: true })),
        due_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
        id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
        items: Type.Optional(Type.Array(InvoiceItemSchema, { readOnly: true })),
        paid_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        period: Type.Optional(
          Type.Array(Type.String({ format: 'date' }), {
            description: 'Indicates what period the price was calculated for',
            readOnly: true,
          }),
        ),
        pricing: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
        state: Type.Optional(InvoiceStateEnumSchema),
        total_no_vat: Type.Optional(
          Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
        ),
        total_vat: Type.Optional(
          Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
        ),
        total_with_vat: Type.Optional(
          Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
        ),
        updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
        vat: Type.Optional(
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
  .post(
    '/billing/invoices/:id/mark_as_paid/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    tbValidator('json', InvoiceSchema),
    tbValidator(
      'form',
      Type.Object({
        account: Type.Object({
          billing_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
          billing_reference: Type.Optional(Type.String({ maxLength: 20 })),
          billing_vat: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          id: Type.String({ format: 'uuid', readOnly: true }),
          name: Type.String({ maxLength: 100 }),
          registry_code: Type.Optional(Type.String({ maxLength: 20 })),
          slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true }),
          vatin: Type.Optional(Type.String({ maxLength: 20 })),
        }),
        billing_method: InvoiceBillingMethodEnumSchema,
        confirmed_at: Type.String({ format: 'date-time', readOnly: true }),
        confirmed_by: Type.String({ format: 'uri', readOnly: true }),
        created_at: Type.String({ format: 'date-time', readOnly: true }),
        currency: Type.String({ readOnly: true }),
        due_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
        id: Type.String({ format: 'uuid', readOnly: true }),
        items: Type.Array(InvoiceItemSchema, { readOnly: true }),
        paid_at: Type.String({ format: 'date-time', readOnly: true }),
        period: Type.Array(Type.String({ format: 'date' }), {
          description: 'Indicates what period the price was calculated for',
          readOnly: true,
        }),
        pricing: Type.String({ format: 'uuid', readOnly: true }),
        state: InvoiceStateEnumSchema,
        total_no_vat: Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
        total_vat: Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
        total_with_vat: Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
        updated_at: Type.String({ format: 'date-time', readOnly: true }),
        url: Type.String({ format: 'uri', readOnly: true }),
        vat: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/stripe_payments/',
    tbValidator(
      'query',
      Type.Object({
        billable_account: Type.Optional(Type.String()),
        cursor: Type.Optional(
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
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        invoice: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
        state: Type.Optional(
          Type.Union([
            Type.Literal('draft'),
            Type.Literal('failed'),
            Type.Literal('saved'),
            Type.Literal('settled'),
            Type.Literal('rejected'),
            Type.Literal('retried'),
            Type.Literal('cancelled'),
          ]),
        ),
        stripe_state: Type.Optional(
          Type.Union([
            Type.Null(),
            Type.Literal('requires_payment_method'),
            Type.Literal('requires_confirmation'),
            Type.Literal('requires_capture'),
            Type.Literal('requires_action'),
            Type.Literal('processing'),
            Type.Literal('succeeded'),
            Type.Literal('canceled'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/stripe_payments/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/transactions/',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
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
        customer: Type.Optional(Type.String()),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        invoice__account: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page_size: Type.Optional(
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
        state: Type.Optional(
          Type.Union([
            Type.Literal('draft'),
            Type.Literal('failed'),
            Type.Literal('saved'),
            Type.Literal('settled'),
            Type.Literal('rejected'),
            Type.Literal('voided'),
            Type.Literal('refunded'),
            Type.Literal('retried'),
            Type.Literal('cancelled'),
            Type.Literal('imported'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing/transactions/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
