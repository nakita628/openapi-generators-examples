import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonec2containerservicev20141113ListaccountsettingsModel = {
  ListAccountSettingsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListAccountSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonEC2ContainerServiceV20141113.ListAccountSettings'),
  }),
} as const

export type XAmzTargetAmazonec2containerservicev20141113ListaccountsettingsModel = {
  [
    k in keyof typeof XAmzTargetAmazonec2containerservicev20141113ListaccountsettingsModel
  ]: UnwrapSchema<(typeof XAmzTargetAmazonec2containerservicev20141113ListaccountsettingsModel)[k]>
}
