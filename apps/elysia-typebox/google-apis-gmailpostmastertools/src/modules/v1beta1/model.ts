import { t, type UnwrapSchema } from 'elysia'

export const V1beta1Model = {
  gmailpostmastertoolsDomainsListQuery: t.Object({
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
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageToken: t.Optional(t.String()),
  }),
  gmailpostmastertoolsDomainsTrafficStatsGetParams: t.Object({ parent: t.String() }),
  gmailpostmastertoolsDomainsTrafficStatsGetQuery: t.Object({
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
  gmailpostmastertoolsDomainsTrafficStatsListParams: t.Object({ parent: t.String() }),
  gmailpostmastertoolsDomainsTrafficStatsListQuery: t.Object({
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
    'endDate.day': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'endDate.month': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'endDate.year': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageToken: t.Optional(t.String()),
    'startDate.day': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'startDate.month': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'startDate.year': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type V1beta1Model = {
  [k in keyof typeof V1beta1Model]: UnwrapSchema<(typeof V1beta1Model)[k]>
}
