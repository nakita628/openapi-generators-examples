import { t, type UnwrapSchema } from 'elysia'

export const TransactionModel = {
  getTransactionByHashParams: t.Object({ hash: t.String() }),
  optionsTransactionByHashParams: t.Object({ hash: t.String() }),
  getTransactionByHashReceiptParams: t.Object({ hash: t.String() }),
  optionsTransactionByHashReceiptParams: t.Object({ hash: t.String() }),
} as const

export type TransactionModel = {
  [k in keyof typeof TransactionModel]: UnwrapSchema<(typeof TransactionModel)[k]>
}
