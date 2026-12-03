import { t, type UnwrapSchema } from 'elysia'

export const OrderreturnsModel = {
  contentOrderreturnsListParams: t.Object({ merchantId: t.String() }),
  contentOrderreturnsListQuery: t.Object({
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
    createdEndDate: t.Optional(t.String()),
    createdStartDate: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    orderBy: t.Optional(
      t.UnionEnum(['RETURN_CREATION_TIME_DESC', 'RETURN_CREATION_TIME_ASC'], {
        default: undefined,
      }),
    ),
    pageToken: t.Optional(t.String()),
  }),
  contentOrderreturnsGetParams: t.Object({ merchantId: t.String(), returnId: t.String() }),
  contentOrderreturnsGetQuery: t.Object({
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

export type OrderreturnsModel = {
  [k in keyof typeof OrderreturnsModel]: UnwrapSchema<(typeof OrderreturnsModel)[k]>
}
