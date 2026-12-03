import { t, type UnwrapSchema } from 'elysia'
import { AccessScopePathRequestSchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatenetworkinsightsaccessscopeModel = {
  GET_CreateNetworkInsightsAccessScopeQuery: t.Object({
    MatchPath: t.Optional(t.Array(t.Intersect([AccessScopePathRequestSchema, t.Unknown()]))),
    ExcludePath: t.Optional(t.Array(t.Intersect([AccessScopePathRequestSchema, t.Unknown()]))),
    ClientToken: t.String(),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateNetworkInsightsAccessScope'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateNetworkInsightsAccessScopeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateNetworkInsightsAccessScopeQuery: t.Object({
    Action: t.Literal('CreateNetworkInsightsAccessScope'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateNetworkInsightsAccessScopeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatenetworkinsightsaccessscopeModel = {
  [k in keyof typeof ActionCreatenetworkinsightsaccessscopeModel]: UnwrapSchema<
    (typeof ActionCreatenetworkinsightsaccessscopeModel)[k]
  >
}
