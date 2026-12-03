import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionStartnetworkinsightsanalysisModel = {
  GET_StartNetworkInsightsAnalysisQuery: t.Object({
    NetworkInsightsPathId: t.String(),
    AdditionalAccount: t.Optional(t.Array(t.String())),
    FilterInArn: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 1283 }))),
    DryRun: t.Optional(t.Boolean()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    ClientToken: t.String(),
    Action: t.Literal('StartNetworkInsightsAnalysis'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_StartNetworkInsightsAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StartNetworkInsightsAnalysisQuery: t.Object({
    Action: t.Literal('StartNetworkInsightsAnalysis'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_StartNetworkInsightsAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStartnetworkinsightsanalysisModel = {
  [k in keyof typeof ActionStartnetworkinsightsanalysisModel]: UnwrapSchema<
    (typeof ActionStartnetworkinsightsanalysisModel)[k]
  >
}
