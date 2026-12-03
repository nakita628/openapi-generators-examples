import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetGlobalacceleratorV20180706ListcustomroutinglistenersModel = {
  ListCustomRoutingListenersQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListCustomRoutingListenersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('GlobalAccelerator_V20180706.ListCustomRoutingListeners'),
  }),
} as const

export type XAmzTargetGlobalacceleratorV20180706ListcustomroutinglistenersModel = {
  [
    k in keyof typeof XAmzTargetGlobalacceleratorV20180706ListcustomroutinglistenersModel
  ]: UnwrapSchema<(typeof XAmzTargetGlobalacceleratorV20180706ListcustomroutinglistenersModel)[k]>
}
