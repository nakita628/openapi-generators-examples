import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletenetworkinsightsaccessscopeanalysisModel = {
  GET_DeleteNetworkInsightsAccessScopeAnalysisQuery: t.Object({
    NetworkInsightsAccessScopeAnalysisId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteNetworkInsightsAccessScopeAnalysis'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteNetworkInsightsAccessScopeAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteNetworkInsightsAccessScopeAnalysisQuery: t.Object({
    Action: t.Literal('DeleteNetworkInsightsAccessScopeAnalysis'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteNetworkInsightsAccessScopeAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletenetworkinsightsaccessscopeanalysisModel = {
  [k in keyof typeof ActionDeletenetworkinsightsaccessscopeanalysisModel]: UnwrapSchema<
    (typeof ActionDeletenetworkinsightsaccessscopeanalysisModel)[k]
  >
}
