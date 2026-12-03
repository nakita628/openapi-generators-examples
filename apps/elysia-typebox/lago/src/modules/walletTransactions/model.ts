import { t, type UnwrapSchema } from 'elysia'

export const WalletTransactionsModel = {
  findWalletTransactionParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: 'bb0a27be-51f7-4f4f-aad0-2abc80534c0f' }),
  }),
  walletTransactionPaymentUrlParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  findAllWalletTransactionConsumptionsParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  findAllWalletTransactionConsumptionsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
  }),
  findAllWalletTransactionFundingsParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  findAllWalletTransactionFundingsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
  }),
} as const

export type WalletTransactionsModel = {
  [k in keyof typeof WalletTransactionsModel]: UnwrapSchema<(typeof WalletTransactionsModel)[k]>
}
