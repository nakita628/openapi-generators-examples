import { t, type UnwrapSchema } from 'elysia'

export const OrderreportsModel = {
  contentOrderreportsListdisbursementsParams: t.Object({ merchantId: t.String() }),
  contentOrderreportsListdisbursementsQuery: t.Object({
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
    disbursementEndDate: t.Optional(t.String()),
    disbursementStartDate: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageToken: t.Optional(t.String()),
  }),
  contentOrderreportsListtransactionsParams: t.Object({
    merchantId: t.String(),
    disbursementId: t.String(),
  }),
  contentOrderreportsListtransactionsQuery: t.Object({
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
    transactionEndDate: t.Optional(t.String()),
    transactionStartDate: t.Optional(t.String()),
  }),
} as const

export type OrderreportsModel = {
  [k in keyof typeof OrderreportsModel]: UnwrapSchema<(typeof OrderreportsModel)[k]>
}
