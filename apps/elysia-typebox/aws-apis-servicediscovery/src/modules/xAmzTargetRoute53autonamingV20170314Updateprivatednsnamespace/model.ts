import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53autonamingV20170314UpdateprivatednsnamespaceModel = {
  UpdatePrivateDnsNamespaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace'),
  }),
} as const

export type XAmzTargetRoute53autonamingV20170314UpdateprivatednsnamespaceModel = {
  [
    k in keyof typeof XAmzTargetRoute53autonamingV20170314UpdateprivatednsnamespaceModel
  ]: UnwrapSchema<(typeof XAmzTargetRoute53autonamingV20170314UpdateprivatednsnamespaceModel)[k]>
}
