import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetDevicefarm20150623RenewofferingModel = {
  RenewOfferingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('DeviceFarm_20150623.RenewOffering'),
  }),
} as const

export type XAmzTargetDevicefarm20150623RenewofferingModel = {
  [k in keyof typeof XAmzTargetDevicefarm20150623RenewofferingModel]: UnwrapSchema<
    (typeof XAmzTargetDevicefarm20150623RenewofferingModel)[k]
  >
}
