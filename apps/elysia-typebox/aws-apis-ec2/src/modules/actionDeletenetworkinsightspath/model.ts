import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletenetworkinsightspathModel = {
  GET_DeleteNetworkInsightsPathQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    NetworkInsightsPathId: t.String(),
    Action: t.Literal('DeleteNetworkInsightsPath'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteNetworkInsightsPathHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteNetworkInsightsPathQuery: t.Object({
    Action: t.Literal('DeleteNetworkInsightsPath'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteNetworkInsightsPathHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletenetworkinsightspathModel = {
  [k in keyof typeof ActionDeletenetworkinsightspathModel]: UnwrapSchema<
    (typeof ActionDeletenetworkinsightspathModel)[k]
  >
}
