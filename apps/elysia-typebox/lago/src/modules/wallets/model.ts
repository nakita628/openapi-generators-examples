import { t, type UnwrapSchema } from 'elysia'

export const WalletsModel = {
  findAllWalletsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    currency: t.Optional(t.String({ example: 'EUR' })),
    external_customer_id: t.Optional(t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' })),
    'billing_entity_codes[]': t.Optional(
      t.Array(t.String(), { example: ['billing_entity_code_1', 'billing_entity_code_2'] }),
    ),
  }),
  findWalletParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  updateWalletParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  destroyWalletParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  replaceWalletMetadataParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  deleteAllWalletMetadataParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  mergeWalletMetadataParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  deleteWalletMetadataKeyParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    key: t.String({ example: 'external_id' }),
  }),
  findAllWalletTransactionsParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  findAllWalletTransactionsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    status: t.Optional(t.String({ example: 'pending' })),
    transaction_status: t.Optional(t.String({ example: 'purchased' })),
    transaction_type: t.Optional(t.String({ example: 'inbound' })),
    'metadata[key]': t.Optional(t.String({ example: 'someValue' })),
  }),
} as const

export type WalletsModel = {
  [k in keyof typeof WalletsModel]: UnwrapSchema<(typeof WalletsModel)[k]>
}
