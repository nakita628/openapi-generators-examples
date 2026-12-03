import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsec2instanceconnectserviceSendsshpublickeyModel = {
  SendSSHPublicKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSEC2InstanceConnectService.SendSSHPublicKey'),
  }),
} as const

export type XAmzTargetAwsec2instanceconnectserviceSendsshpublickeyModel = {
  [k in keyof typeof XAmzTargetAwsec2instanceconnectserviceSendsshpublickeyModel]: UnwrapSchema<
    (typeof XAmzTargetAwsec2instanceconnectserviceSendsshpublickeyModel)[k]
  >
}
