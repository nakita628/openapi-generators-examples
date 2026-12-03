import { t, type UnwrapSchema } from 'elysia'

export const ProductstatusesModel = {
  contentProductstatusesCustombatchQuery: t.Object({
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
    includeAttributes: t.Optional(t.Boolean()),
  }),
  contentProductstatusesListParams: t.Object({ merchantId: t.String() }),
  contentProductstatusesListQuery: t.Object({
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
    destinations: t.Optional(t.Array(t.String())),
    includeAttributes: t.Optional(t.Boolean()),
    includeInvalidInsertedItems: t.Optional(t.Boolean()),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageToken: t.Optional(t.String()),
  }),
  contentProductstatusesGetParams: t.Object({ merchantId: t.String(), productId: t.String() }),
  contentProductstatusesGetQuery: t.Object({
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
    destinations: t.Optional(t.Array(t.String())),
    includeAttributes: t.Optional(t.Boolean()),
  }),
} as const

export type ProductstatusesModel = {
  [k in keyof typeof ProductstatusesModel]: UnwrapSchema<(typeof ProductstatusesModel)[k]>
}
