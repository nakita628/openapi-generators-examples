import { t, type UnwrapSchema } from 'elysia'

export const V1p7beta1Model = {
  cloudassetOperationsGetParams: t.Object({ name: t.String() }),
  cloudassetOperationsGetQuery: t.Object({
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
} as const

export type V1p7beta1Model = {
  [k in keyof typeof V1p7beta1Model]: UnwrapSchema<(typeof V1p7beta1Model)[k]>
}
