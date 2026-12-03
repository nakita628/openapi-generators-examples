import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetGlobalacceleratorV20180706AllowcustomroutingtrafficModel = {
  AllowCustomRoutingTrafficHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('GlobalAccelerator_V20180706.AllowCustomRoutingTraffic'),
  }),
} as const

export type XAmzTargetGlobalacceleratorV20180706AllowcustomroutingtrafficModel = {
  [
    k in keyof typeof XAmzTargetGlobalacceleratorV20180706AllowcustomroutingtrafficModel
  ]: UnwrapSchema<(typeof XAmzTargetGlobalacceleratorV20180706AllowcustomroutingtrafficModel)[k]>
}
