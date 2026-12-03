import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribenetworkinsightsanalysesModel = {
  GET_DescribeNetworkInsightsAnalysesQuery: t.Object({
    NetworkInsightsAnalysisId: t.Optional(t.Array(t.String())),
    NetworkInsightsPathId: t.Optional(t.String()),
    AnalysisStartTime: t.Optional(t.Date()),
    AnalysisEndTime: t.Optional(t.Date()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    DryRun: t.Optional(t.Boolean()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeNetworkInsightsAnalyses'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeNetworkInsightsAnalysesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeNetworkInsightsAnalysesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeNetworkInsightsAnalyses'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeNetworkInsightsAnalysesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribenetworkinsightsanalysesModel = {
  [k in keyof typeof ActionDescribenetworkinsightsanalysesModel]: UnwrapSchema<
    (typeof ActionDescribenetworkinsightsanalysesModel)[k]
  >
}
