import { t, type UnwrapSchema } from 'elysia'

export const BillingModel = {
  billing_customers_listQuery: t.Object({
    account: t.Optional(t.String()),
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  billing_customers_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  billing_customers_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  billing_customers_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  billing_customers_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  billing_customers_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  billing_customers_partial_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  billing_customers_partial_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  billing_customers_client_token_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  billing_customers_client_token_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  billing_invoices_listQuery: t.Object({
    account: t.Optional(t.String()),
    billing_method: t.Optional(
      t.UnionEnum(['braintree', 'invoice', 'stripe'], { default: undefined }),
    ),
    confirmed_at__date: t.Optional(t.Date()),
    confirmed_at__date_or_isnull: t.Optional(t.Date()),
    confirmed_at__gt: t.Optional(t.String()),
    confirmed_at__gt_or_isnull: t.Optional(t.String()),
    confirmed_at__gte: t.Optional(t.String()),
    confirmed_at__gte_or_isnull: t.Optional(t.String()),
    confirmed_at__lt: t.Optional(t.String()),
    confirmed_at__lt_or_isnull: t.Optional(t.String()),
    confirmed_at__lte: t.Optional(t.String()),
    confirmed_at__lte_or_isnull: t.Optional(t.String()),
    created_at: t.Optional(t.String()),
    created_at__date: t.Optional(t.Date()),
    created_at__date_or_isnull: t.Optional(t.Date()),
    created_at__gt: t.Optional(t.String()),
    created_at__gt_or_isnull: t.Optional(t.String()),
    created_at__gte: t.Optional(t.String()),
    created_at__gte_or_isnull: t.Optional(t.String()),
    created_at__lt: t.Optional(t.String()),
    created_at__lt_or_isnull: t.Optional(t.String()),
    created_at__lte: t.Optional(t.String()),
    created_at__lte_or_isnull: t.Optional(t.String()),
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    ordering: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    state: t.Optional(
      t.UnionEnum(['draft', 'confirmed', 'overdue', 'paid', 'cancelled'], { default: undefined }),
    ),
  }),
  billing_invoices_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  billing_invoices_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  billing_invoices_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  billing_invoices_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  billing_invoices_partial_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  billing_invoices_partial_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  billing_invoices_mark_as_paid_createParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  billing_invoices_mark_as_paid_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  billing_stripe_payments_listQuery: t.Object({
    billable_account: t.Optional(t.String()),
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    invoice: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    state: t.Optional(
      t.UnionEnum(['draft', 'failed', 'saved', 'settled', 'rejected', 'retried', 'cancelled'], {
        default: undefined,
      }),
    ),
    stripe_state: t.Optional(
      t.Union([
        t.Null(),
        t.Literal('requires_payment_method'),
        t.Literal('requires_confirmation'),
        t.Literal('requires_capture'),
        t.Literal('requires_action'),
        t.Literal('processing'),
        t.Literal('succeeded'),
        t.Literal('canceled'),
      ]),
    ),
  }),
  billing_stripe_payments_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  billing_stripe_payments_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  billing_transactions_listQuery: t.Object({
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    customer: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    invoice__account: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  }),
  billing_transactions_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  billing_transactions_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type BillingModel = {
  [k in keyof typeof BillingModel]: UnwrapSchema<(typeof BillingModel)[k]>
}
