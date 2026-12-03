import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetDevicefarm20150623ListofferingsModel = {
  ListOfferingsQuery: t.Object({ nextToken: t.Optional(t.String()) }),
  ListOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('DeviceFarm_20150623.ListOfferings'),
  }),
} as const

export type XAmzTargetDevicefarm20150623ListofferingsModel = {
  [k in keyof typeof XAmzTargetDevicefarm20150623ListofferingsModel]: UnwrapSchema<
    (typeof XAmzTargetDevicefarm20150623ListofferingsModel)[k]
  >
}
