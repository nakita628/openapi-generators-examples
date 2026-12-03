import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsec2instanceconnectserviceSendserialconsolesshpublickeyModel = {
  SendSerialConsoleSSHPublicKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey'),
  }),
} as const

export type XAmzTargetAwsec2instanceconnectserviceSendserialconsolesshpublickeyModel = {
  [
    k in keyof typeof XAmzTargetAwsec2instanceconnectserviceSendserialconsolesshpublickeyModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAwsec2instanceconnectserviceSendserialconsolesshpublickeyModel)[k]
  >
}
