import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletenetworkinsightsanalysisModel = {
  GET_DeleteNetworkInsightsAnalysisQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    NetworkInsightsAnalysisId: t.String(),
    Action: t.Literal('DeleteNetworkInsightsAnalysis'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteNetworkInsightsAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteNetworkInsightsAnalysisQuery: t.Object({
    Action: t.Literal('DeleteNetworkInsightsAnalysis'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteNetworkInsightsAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletenetworkinsightsanalysisModel = {
  [k in keyof typeof ActionDeletenetworkinsightsanalysisModel]: UnwrapSchema<
    (typeof ActionDeletenetworkinsightsanalysisModel)[k]
  >
}
