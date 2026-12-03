import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetDevicefarm20150623GetdeviceinstanceModel = {
  GetDeviceInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('DeviceFarm_20150623.GetDeviceInstance'),
  }),
} as const

export type XAmzTargetDevicefarm20150623GetdeviceinstanceModel = {
  [k in keyof typeof XAmzTargetDevicefarm20150623GetdeviceinstanceModel]: UnwrapSchema<
    (typeof XAmzTargetDevicefarm20150623GetdeviceinstanceModel)[k]
  >
}
