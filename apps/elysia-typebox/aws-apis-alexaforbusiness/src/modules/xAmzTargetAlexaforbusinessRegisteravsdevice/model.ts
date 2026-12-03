import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAlexaforbusinessRegisteravsdeviceModel = {
  RegisterAVSDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AlexaForBusiness.RegisterAVSDevice'),
  }),
} as const

export type XAmzTargetAlexaforbusinessRegisteravsdeviceModel = {
  [k in keyof typeof XAmzTargetAlexaforbusinessRegisteravsdeviceModel]: UnwrapSchema<
    (typeof XAmzTargetAlexaforbusinessRegisteravsdeviceModel)[k]
  >
}
