import { t, type UnwrapSchema } from 'elysia'
import { E164PhoneNumberSchema } from '../../components/schemas'

export const PhoneNumberOrdersModel = {
  ListPhoneNumberOrdersQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 99 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListPhoneNumberOrdersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePhoneNumberOrderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePhoneNumberOrderBody: t.Object({
    ProductType: t.UnionEnum(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn'], {
      description: 'The phone number product type.',
      default: undefined,
    }),
    E164PhoneNumbers: t.Array(E164PhoneNumberSchema, {
      description: 'List of phone numbers, in E.164 format.',
    }),
  }),
  GetPhoneNumberOrderParams: t.Object({
    phoneNumberOrderId: t.String({
      pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
    }),
  }),
  GetPhoneNumberOrderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type PhoneNumberOrdersModel = {
  [k in keyof typeof PhoneNumberOrdersModel]: UnwrapSchema<(typeof PhoneNumberOrdersModel)[k]>
}
