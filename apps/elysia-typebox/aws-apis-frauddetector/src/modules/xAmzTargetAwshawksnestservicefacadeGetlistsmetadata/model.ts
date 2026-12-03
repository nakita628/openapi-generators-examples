import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwshawksnestservicefacadeGetlistsmetadataModel = {
  GetListsMetadataQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetListsMetadataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSHawksNestServiceFacade.GetListsMetadata'),
  }),
} as const

export type XAmzTargetAwshawksnestservicefacadeGetlistsmetadataModel = {
  [k in keyof typeof XAmzTargetAwshawksnestservicefacadeGetlistsmetadataModel]: UnwrapSchema<
    (typeof XAmzTargetAwshawksnestservicefacadeGetlistsmetadataModel)[k]
  >
}
