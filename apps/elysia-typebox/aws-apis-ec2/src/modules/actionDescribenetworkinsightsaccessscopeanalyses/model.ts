import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribenetworkinsightsaccessscopeanalysesModel = {
  GET_DescribeNetworkInsightsAccessScopeAnalysesQuery: t.Object({
    NetworkInsightsAccessScopeAnalysisId: t.Optional(t.Array(t.String())),
    NetworkInsightsAccessScopeId: t.Optional(t.String()),
    AnalysisStartTimeBegin: t.Optional(t.Date()),
    AnalysisStartTimeEnd: t.Optional(t.Date()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    DryRun: t.Optional(t.Boolean()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeNetworkInsightsAccessScopeAnalyses'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeNetworkInsightsAccessScopeAnalysesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeNetworkInsightsAccessScopeAnalysesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeNetworkInsightsAccessScopeAnalyses'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeNetworkInsightsAccessScopeAnalysesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribenetworkinsightsaccessscopeanalysesModel = {
  [k in keyof typeof ActionDescribenetworkinsightsaccessscopeanalysesModel]: UnwrapSchema<
    (typeof ActionDescribenetworkinsightsaccessscopeanalysesModel)[k]
  >
}
