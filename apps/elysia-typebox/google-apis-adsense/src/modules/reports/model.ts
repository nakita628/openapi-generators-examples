import { t, type UnwrapSchema } from 'elysia'

export const ReportsModel = {
  adsenseReportsGenerateQuery: t.Object({
    alt: t.Optional(t.UnionEnum(['csv', 'json'], { default: undefined })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    startDate: t.String(),
    endDate: t.String(),
    accountId: t.Optional(t.Array(t.String())),
    currency: t.Optional(t.String()),
    dimension: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.Array(t.String())),
    locale: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 50000 })),
    metric: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.Array(t.String())),
    startIndex: t.Optional(t.Integer({ minimum: 0, maximum: 5000 })),
    useTimezoneReporting: t.Optional(t.Boolean()),
  }),
  adsenseReportsSavedListQuery: t.Object({
    alt: t.Optional(t.UnionEnum(['csv', 'json'], { default: undefined })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
    pageToken: t.Optional(t.String()),
  }),
  adsenseReportsSavedGenerateParams: t.Object({ savedReportId: t.String() }),
  adsenseReportsSavedGenerateQuery: t.Object({
    alt: t.Optional(t.UnionEnum(['csv', 'json'], { default: undefined })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    locale: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 50000 })),
    startIndex: t.Optional(t.Integer({ minimum: 0, maximum: 5000 })),
  }),
} as const

export type ReportsModel = {
  [k in keyof typeof ReportsModel]: UnwrapSchema<(typeof ReportsModel)[k]>
}
