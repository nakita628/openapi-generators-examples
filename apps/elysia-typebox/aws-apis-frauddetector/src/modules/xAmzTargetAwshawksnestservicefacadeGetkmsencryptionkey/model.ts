import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwshawksnestservicefacadeGetkmsencryptionkeyModel = {
  GetKMSEncryptionKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSHawksNestServiceFacade.GetKMSEncryptionKey'),
  }),
} as const

export type XAmzTargetAwshawksnestservicefacadeGetkmsencryptionkeyModel = {
  [k in keyof typeof XAmzTargetAwshawksnestservicefacadeGetkmsencryptionkeyModel]: UnwrapSchema<
    (typeof XAmzTargetAwshawksnestservicefacadeGetkmsencryptionkeyModel)[k]
  >
}
