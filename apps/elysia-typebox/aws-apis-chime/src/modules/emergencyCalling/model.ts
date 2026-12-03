import { t, type UnwrapSchema } from 'elysia'

export const EmergencyCallingModel = {
  ValidateE911AddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ValidateE911AddressBody: t.Object({
    AwsAccountId: t.String({ pattern: '.*\\S.*', description: 'The AWS account ID.' }),
    StreetNumber: t.String({
      pattern: '.*\\S.*',
      description: 'The address street number, such as <code>200</code> or <code>2121</code>.',
    }),
    StreetInfo: t.String({
      pattern: '.*\\S.*',
      description: 'The address street information, such as <code>8th Avenue</code>.',
    }),
    City: t.String({
      pattern: '.*\\S.*',
      description: 'The address city, such as <code>Portland</code>.',
    }),
    State: t.String({
      pattern: '.*\\S.*',
      description: 'The address state, such as <code>ME</code>.',
    }),
    Country: t.String({
      pattern: '.*\\S.*',
      description: 'The address country, such as <code>US</code>. ',
    }),
    PostalCode: t.String({
      pattern: '.*\\S.*',
      description: 'The address postal code, such as <code>04352</code>.',
    }),
  }),
} as const

export type EmergencyCallingModel = {
  [k in keyof typeof EmergencyCallingModel]: UnwrapSchema<(typeof EmergencyCallingModel)[k]>
}
