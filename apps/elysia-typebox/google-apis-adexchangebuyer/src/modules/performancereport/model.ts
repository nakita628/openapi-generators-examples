import { t, type UnwrapSchema } from 'elysia'

export const PerformancereportModel = {
  adexchangebuyerPerformanceReportListQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    accountId: t.String(),
    endDateTime: t.String(),
    startDateTime: t.String(),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    pageToken: t.Optional(t.String()),
  }),
} as const

export type PerformancereportModel = {
  [k in keyof typeof PerformancereportModel]: UnwrapSchema<(typeof PerformancereportModel)[k]>
}
