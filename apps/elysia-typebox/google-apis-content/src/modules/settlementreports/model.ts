import { t, type UnwrapSchema } from 'elysia'

export const SettlementreportsModel = {
  contentSettlementreportsListParams: t.Object({ cssGroupId: t.String() }),
  contentSettlementreportsListQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    access_token: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: undefined })),
    callback: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageToken: t.Optional(t.String()),
    transferEndDate: t.Optional(t.String()),
    transferStartDate: t.Optional(t.String()),
  }),
  contentSettlementreportsGetParams: t.Object({ cssGroupId: t.String(), settlementId: t.String() }),
  contentSettlementreportsGetQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    access_token: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: undefined })),
    callback: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
  }),
  contentSettlementtransactionsListParams: t.Object({
    cssGroupId: t.String(),
    settlementId: t.String(),
  }),
  contentSettlementtransactionsListQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    access_token: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: undefined })),
    callback: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageToken: t.Optional(t.String()),
    transactionIds: t.Optional(t.Array(t.String())),
  }),
} as const

export type SettlementreportsModel = {
  [k in keyof typeof SettlementreportsModel]: UnwrapSchema<(typeof SettlementreportsModel)[k]>
}
