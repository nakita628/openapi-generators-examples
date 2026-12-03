import { t, type UnwrapSchema } from 'elysia'
import { PaymentMethodReferenceSchema } from '../../components/schemas'

export const InvoicesModel = {
  findAllInvoicesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    external_customer_id: t.Optional(t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' })),
    amount_from: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9000 })),
    amount_to: t.Optional(t.Integer({ maximum: 9007199254740991, example: 100000 })),
    issuing_date_from: t.Optional(t.Date({ example: '2022-07-08' })),
    issuing_date_to: t.Optional(t.Date({ example: '2022-08-09' })),
    status: t.Optional(
      t.UnionEnum(['draft', 'finalized', 'failed', 'pending', 'voided'], { default: undefined }),
    ),
    'statuses[]': t.Optional(
      t.Array(
        t.UnionEnum(['draft', 'finalized', 'failed', 'pending', 'voided'], { default: undefined }),
      ),
    ),
    payment_status: t.Optional(
      t.UnionEnum(['pending', 'failed', 'succeeded'], { default: undefined }),
    ),
    'payment_statuses[]': t.Optional(
      t.Array(t.UnionEnum(['pending', 'failed', 'succeeded'], { default: undefined })),
    ),
    payment_overdue: t.Optional(t.Boolean({ example: true })),
    search_term: t.Optional(t.String({ example: 'Jane' })),
    currency: t.Optional(t.String({ example: 'EUR' })),
    payment_dispute_lost: t.Optional(t.Boolean({ example: true })),
    partially_paid: t.Optional(t.Boolean({ example: true })),
    'settlements[]': t.Optional(
      t.Array(t.UnionEnum(['payment', 'credit_note'], { default: undefined }), {
        example: ['payment', 'credit_note'],
      }),
    ),
    invoice_type: t.Optional(
      t.UnionEnum(
        ['subscription', 'add_on', 'credit', 'one_off', 'advance_charges', 'progressive_billing'],
        { default: undefined },
      ),
    ),
    self_billed: t.Optional(t.Boolean({ example: true })),
    'billing_entity_codes[]': t.Optional(
      t.Array(t.String(), { example: ['acme_corp', 'foo_bar'] }),
    ),
    'metadata[key]': t.Optional(t.String({ example: 'someValue' })),
    purchase_order_number: t.Optional(t.String({ example: 'PO-123' })),
  }),
  findInvoiceParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  updateInvoiceParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  deleteInvoiceParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  downloadInvoiceParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  downloadInvoiceXmlParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  finalizeInvoiceParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  loseDisputeInvoiceParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  refreshInvoiceParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  retryInvoiceParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  invoicePaymentUrlParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  retryPaymentParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  retryPaymentBody: t.Object({ payment_method: t.Optional(PaymentMethodReferenceSchema) }),
  voidInvoiceParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
} as const

export type InvoicesModel = {
  [k in keyof typeof InvoicesModel]: UnwrapSchema<(typeof InvoicesModel)[k]>
}
