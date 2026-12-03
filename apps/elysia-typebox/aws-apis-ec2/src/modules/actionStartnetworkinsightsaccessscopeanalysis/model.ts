import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionStartnetworkinsightsaccessscopeanalysisModel = {
  GET_StartNetworkInsightsAccessScopeAnalysisQuery: t.Object({
    NetworkInsightsAccessScopeId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    ClientToken: t.String(),
    Action: t.Literal('StartNetworkInsightsAccessScopeAnalysis'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_StartNetworkInsightsAccessScopeAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StartNetworkInsightsAccessScopeAnalysisQuery: t.Object({
    Action: t.Literal('StartNetworkInsightsAccessScopeAnalysis'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_StartNetworkInsightsAccessScopeAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStartnetworkinsightsaccessscopeanalysisModel = {
  [k in keyof typeof ActionStartnetworkinsightsaccessscopeanalysisModel]: UnwrapSchema<
    (typeof ActionStartnetworkinsightsaccessscopeanalysisModel)[k]
  >
}
