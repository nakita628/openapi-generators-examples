import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletenetworkinsightsaccessscopeModel = {
  GET_DeleteNetworkInsightsAccessScopeQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    NetworkInsightsAccessScopeId: t.String(),
    Action: t.Literal('DeleteNetworkInsightsAccessScope'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteNetworkInsightsAccessScopeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteNetworkInsightsAccessScopeQuery: t.Object({
    Action: t.Literal('DeleteNetworkInsightsAccessScope'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteNetworkInsightsAccessScopeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletenetworkinsightsaccessscopeModel = {
  [k in keyof typeof ActionDeletenetworkinsightsaccessscopeModel]: UnwrapSchema<
    (typeof ActionDeletenetworkinsightsaccessscopeModel)[k]
  >
}
