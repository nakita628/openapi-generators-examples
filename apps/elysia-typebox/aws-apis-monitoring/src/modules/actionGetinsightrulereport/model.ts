import { t, type UnwrapSchema } from 'elysia'

export const ActionGetinsightrulereportModel = {
  GET_GetInsightRuleReportQuery: t.Object({
    RuleName: t.String({ pattern: '[\\x20-\\x7E]+', minLength: 1, maxLength: 128 }),
    StartTime: t.Date(),
    EndTime: t.Date(),
    Period: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
    MaxContributorCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Metrics: t.Optional(
      t.Array(t.String({ pattern: '[\\x20-\\x7E]+', minLength: 1, maxLength: 32 })),
    ),
    OrderBy: t.Optional(t.String({ pattern: '[\\x20-\\x7E]+', minLength: 1, maxLength: 32 })),
    Action: t.Literal('GetInsightRuleReport'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_GetInsightRuleReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetInsightRuleReportQuery: t.Object({
    Action: t.Literal('GetInsightRuleReport'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_GetInsightRuleReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetinsightrulereportModel = {
  [k in keyof typeof ActionGetinsightrulereportModel]: UnwrapSchema<
    (typeof ActionGetinsightrulereportModel)[k]
  >
}
