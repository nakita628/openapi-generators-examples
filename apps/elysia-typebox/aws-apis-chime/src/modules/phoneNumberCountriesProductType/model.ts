import { t, type UnwrapSchema } from 'elysia'

export const PhoneNumberCountriesProductTypeModel = {
  ListSupportedPhoneNumberCountriesQuery: t.Object({
    'product-type': t.UnionEnum(
      ['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn'],
      { default: undefined },
    ),
  }),
  ListSupportedPhoneNumberCountriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type PhoneNumberCountriesProductTypeModel = {
  [k in keyof typeof PhoneNumberCountriesProductTypeModel]: UnwrapSchema<
    (typeof PhoneNumberCountriesProductTypeModel)[k]
  >
}
