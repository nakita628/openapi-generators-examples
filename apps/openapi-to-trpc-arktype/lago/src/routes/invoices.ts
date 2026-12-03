import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InvoiceOneOffCreateInputSchema,
  InvoicePaymentUrlSchema,
  InvoicePreviewInputSchema,
  InvoiceSchema,
  InvoicesPaginatedSchema,
  PaymentMethodReferenceSchema,
} from '../components'

const t = initTRPC.create()

export const invoicesRouter = t.router({
  getInvoices: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'external_customer_id?': 'string',
        'amount_from?': 'number.integer',
        'amount_to?': 'number.integer',
        'issuing_date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'issuing_date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'status?': "'draft' | 'finalized' | 'failed' | 'pending' | 'voided'",
        'statuses[]?': type("'draft' | 'finalized' | 'failed' | 'pending' | 'voided'").array(),
        'payment_status?': "'pending' | 'failed' | 'succeeded'",
        'payment_statuses[]?': type("'pending' | 'failed' | 'succeeded'").array(),
        'payment_overdue?': 'boolean',
        'search_term?': 'string',
        'currency?': 'string',
        'payment_dispute_lost?': 'boolean',
        'partially_paid?': 'boolean',
        'settlements[]?': type("'payment' | 'credit_note'").array(),
        'invoice_type?':
          "'subscription' | 'add_on' | 'credit' | 'one_off' | 'advance_charges' | 'progressive_billing'",
        'self_billed?': 'boolean',
        'billing_entity_codes[]?': 'string[]',
        'metadata[key]?': 'string',
        'purchase_order_number?': 'string',
      }),
    )
    .output(InvoicesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoices: t.procedure
    .input(InvoiceOneOffCreateInputSchema)
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesLagoId: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesLagoId: t.procedure
    .input(
      type({
        lago_id: 'string.uuid',
        invoice: type({
          'payment_status?': type("'pending' | 'succeeded' | 'failed'").describe(
            'The payment status of the invoice. Possible values are `pending`, `failed` or `succeeded`.',
          ),
          'metadata?': type(
            type({
              'id?': type('string.uuid').describe(
                'The metadata object identifier. Only required when updating existing metadata.',
              ),
              'key?': type('string').describe('The key in the key-value pair of the metadata.'),
              'value?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
                )
                .describe('The value in the key-value pair of the metadata (140 characters max).'),
            }),
          ).array(),
        }),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvoicesLagoId: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesLagoIdDownload: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesLagoIdDownloadXml: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesLagoIdFinalize: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesLagoIdLoseDispute: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesLagoIdRefresh: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesLagoIdRetry: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesLagoIdPaymentUrl: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(InvoicePaymentUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesPreview: t.procedure
    .input(InvoicePreviewInputSchema)
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesLagoIdRetryPayment: t.procedure
    .input(type({ lago_id: 'string.uuid', 'payment_method?': PaymentMethodReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesLagoIdVoid: t.procedure
    .input(
      type({
        lago_id: 'string.uuid',
        'generate_credit_note?': type('boolean').describe(
          'Set to `true` to force voiding the invoice and generate a credit note.',
        ),
        'refund_amount?': type('number.integer >= 0').describe(
          'Portion of the invoice amount (in cents) to be refunded to the customer in the generated credit note.',
        ),
        'credit_amount?': type('number.integer >= 0').describe(
          "Portion of the invoice amount (in cents) to be credited to the customer's balance in the generated credit note.",
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
