import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetGlobalacceleratorV20180706ListcustomroutingportmappingsModel = {
  ListCustomRoutingPortMappingsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListCustomRoutingPortMappingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('GlobalAccelerator_V20180706.ListCustomRoutingPortMappings'),
  }),
} as const

export type XAmzTargetGlobalacceleratorV20180706ListcustomroutingportmappingsModel = {
  [
    k in keyof typeof XAmzTargetGlobalacceleratorV20180706ListcustomroutingportmappingsModel
  ]: UnwrapSchema<
    (typeof XAmzTargetGlobalacceleratorV20180706ListcustomroutingportmappingsModel)[k]
  >
}
