import { t, type UnwrapSchema } from 'elysia'
import { NetlicensingSchema } from '../../components/schemas'

export const TransactionModel = {
  listTransactionsResponse200: t.Array(NetlicensingSchema),
  createTransactionBody: t.Object({
    active: t.BooleanString({ description: "Always 'true' for Transactions" }),
    dateClosed: t.Optional(t.Date()),
    dateCreated: t.Optional(t.Date()),
    licenseeNumber: t.Optional(t.String()),
    number: t.Optional(
      t.String({
        description:
          'Unique number (across all Products of a Vendor) that identifies the Transaction',
      }),
    ),
    paymentMethod: t.Optional(t.String()),
    source: t.Literal('SHOP', { description: 'AUTO Transaction for internal use only' }),
    status: t.UnionEnum(['CANCELLED', 'CLOSED', 'PENDING'], { default: undefined }),
  }),
  getTransactionParams: t.Object({ transactionNumber: t.String() }),
  updateTransactionParams: t.Object({ transactionNumber: t.String() }),
  updateTransactionBody: t.Object({
    active: t.Optional(t.BooleanString({ description: "Always 'true' for Transactions" })),
    dateClosed: t.Optional(t.Date()),
    dateCreated: t.Optional(t.Date()),
    number: t.Optional(
      t.String({
        description:
          'Unique number (across all Products of a Vendor) that identifies the Transaction',
      }),
    ),
    paymentMethod: t.Optional(t.String()),
    source: t.Optional(
      t.Literal('SHOP', { description: 'AUTO Transaction for internal use only' }),
    ),
    status: t.Optional(t.UnionEnum(['CANCELLED', 'CLOSED', 'PENDING'], { default: undefined })),
  }),
} as const

export type TransactionModel = {
  [k in keyof typeof TransactionModel]: UnwrapSchema<(typeof TransactionModel)[k]>
}
