import { t, type UnwrapSchema } from 'elysia'

export const ActionGetnetworkinsightsaccessscopecontentModel = {
  GET_GetNetworkInsightsAccessScopeContentQuery: t.Object({
    NetworkInsightsAccessScopeId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetNetworkInsightsAccessScopeContent'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetNetworkInsightsAccessScopeContentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetNetworkInsightsAccessScopeContentQuery: t.Object({
    Action: t.Literal('GetNetworkInsightsAccessScopeContent'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetNetworkInsightsAccessScopeContentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetnetworkinsightsaccessscopecontentModel = {
  [k in keyof typeof ActionGetnetworkinsightsaccessscopecontentModel]: UnwrapSchema<
    (typeof ActionGetnetworkinsightsaccessscopecontentModel)[k]
  >
}
