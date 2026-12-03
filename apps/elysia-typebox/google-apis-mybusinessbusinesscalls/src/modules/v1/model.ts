import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  mybusinessbusinesscallsLocationsGetBusinesscallssettingsParams: t.Object({ parent: t.String() }),
  mybusinessbusinesscallsLocationsGetBusinesscallssettingsQuery: t.Object({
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
  mybusinessbusinesscallsLocationsUpdateBusinesscallssettingsParams: t.Object({
    parent: t.String(),
  }),
  mybusinessbusinesscallsLocationsUpdateBusinesscallssettingsQuery: t.Object({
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
    updateMask: t.Optional(t.String()),
  }),
  mybusinessbusinesscallsLocationsBusinesscallsinsightsListParams: t.Object({ parent: t.String() }),
  mybusinessbusinesscallsLocationsBusinesscallsinsightsListQuery: t.Object({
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
    filter: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageToken: t.Optional(t.String()),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
