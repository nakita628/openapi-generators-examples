import { t, type UnwrapSchema } from 'elysia'

export const ActionEnablereachabilityanalyzerorganizationsharingModel = {
  GET_EnableReachabilityAnalyzerOrganizationSharingQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('EnableReachabilityAnalyzerOrganizationSharing'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_EnableReachabilityAnalyzerOrganizationSharingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableReachabilityAnalyzerOrganizationSharingQuery: t.Object({
    Action: t.Literal('EnableReachabilityAnalyzerOrganizationSharing'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_EnableReachabilityAnalyzerOrganizationSharingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnablereachabilityanalyzerorganizationsharingModel = {
  [k in keyof typeof ActionEnablereachabilityanalyzerorganizationsharingModel]: UnwrapSchema<
    (typeof ActionEnablereachabilityanalyzerorganizationsharingModel)[k]
  >
}
