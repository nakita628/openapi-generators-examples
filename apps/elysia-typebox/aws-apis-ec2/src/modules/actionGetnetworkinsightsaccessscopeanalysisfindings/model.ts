import { t, type UnwrapSchema } from 'elysia'

export const ActionGetnetworkinsightsaccessscopeanalysisfindingsModel = {
  GET_GetNetworkInsightsAccessScopeAnalysisFindingsQuery: t.Object({
    NetworkInsightsAccessScopeAnalysisId: t.String(),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    NextToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetNetworkInsightsAccessScopeAnalysisFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetNetworkInsightsAccessScopeAnalysisFindingsQuery: t.Object({
    Action: t.Literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetNetworkInsightsAccessScopeAnalysisFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetnetworkinsightsaccessscopeanalysisfindingsModel = {
  [k in keyof typeof ActionGetnetworkinsightsaccessscopeanalysisfindingsModel]: UnwrapSchema<
    (typeof ActionGetnetworkinsightsaccessscopeanalysisfindingsModel)[k]
  >
}
