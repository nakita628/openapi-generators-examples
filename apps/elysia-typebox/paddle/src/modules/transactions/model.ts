import { t, type UnwrapSchema } from 'elysia'
import {
  MetaSchema,
  PaginatedMetaSchema,
  TransactionSchema,
  TransactionIncludesSchema,
  TransactionPreviewSchema,
} from '../../components/schemas'

export const TransactionsModel = {
  listTransactionsQuery: t.Object({
    include: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'address',
            'adjustments',
            'adjustments_totals',
            'available_payment_methods',
            'business',
            'customer',
            'discount',
          ],
          { default: undefined },
        ),
      ),
    ),
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    billed_at: t.Optional(t.String()),
    collection_mode: t.Optional(
      t.UnionEnum(['automatic', 'manual'], {
        title: 'Collection mode',
        description: 'How payment is collected. `automatic` for checkout, `manual` for invoices.',
        default: undefined,
      }),
    ),
    created_at: t.Optional(t.String()),
    customer_id: t.Optional(t.Array(t.String())),
    invoice_number: t.Optional(t.Array(t.String())),
    origin: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'api',
            'subscription_charge',
            'subscription_payment_method_change',
            'subscription_recurring',
            'subscription_update',
            'subscription_import',
            'web',
          ],
          { default: undefined },
        ),
      ),
    ),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['draft', 'ready', 'billed', 'paid', 'completed', 'canceled', 'past_due'], {
          default: undefined,
        }),
      ),
    ),
    subscription_id: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    per_page: t.Optional(t.Integer({ maximum: 30, default: 30 })),
    updated_at: t.Optional(t.String()),
  }),
  listTransactionsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listTransactionsResponse200: t.Object({
    data: t.Array(TransactionIncludesSchema),
    meta: PaginatedMetaSchema,
  }),
  createTransactionQuery: t.Object({
    include: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'address',
            'adjustments',
            'adjustments_totals',
            'available_payment_methods',
            'business',
            'customer',
            'discount',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  createTransactionResponse201: t.Object({ data: TransactionIncludesSchema, meta: MetaSchema }),
  getTransactionParams: t.Object({ transaction_id: t.String() }),
  getTransactionQuery: t.Object({
    include: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'address',
            'adjustments',
            'adjustments_totals',
            'available_payment_methods',
            'business',
            'customer',
            'discount',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getTransactionResponse200: t.Object({ data: TransactionIncludesSchema, meta: MetaSchema }),
  updateTransactionParams: t.Object({ transaction_id: t.String() }),
  updateTransactionQuery: t.Object({
    include: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'address',
            'adjustments',
            'adjustments_totals',
            'available_payment_methods',
            'business',
            'customer',
            'discount',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  updateTransactionResponse200: t.Object({ data: TransactionIncludesSchema, meta: MetaSchema }),
  previewTransactionCreateResponse200: t.Object({
    data: TransactionPreviewSchema,
    meta: MetaSchema,
  }),
  reviseTransactionParams: t.Object({ transaction_id: t.String() }),
  reviseTransactionResponse200: t.Object({ data: TransactionSchema, meta: MetaSchema }),
  getTransactionInvoiceParams: t.Object({ transaction_id: t.String() }),
  getTransactionInvoiceQuery: t.Object({
    disposition: t.Optional(
      t.UnionEnum(['attachment', 'inline'], { title: 'Disposition', default: 'attachment' }),
    ),
  }),
} as const

export type TransactionsModel = {
  [k in keyof typeof TransactionsModel]: UnwrapSchema<(typeof TransactionsModel)[k]>
}
