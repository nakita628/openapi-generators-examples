import { t, type UnwrapSchema } from 'elysia'

export const PhoneVerifyModel = {
  PhoneVerifyBody: t.Object({
    'code-length': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of digits to use in the security code (between 4 and 12)',
        default: 6,
      }),
    ),
    'country-code': t.Optional(
      t.String({
        description:
          'ISO 2-letter country code, assume numbers are based in this country. <br>If not set numbers are assumed to be in international format (with or without the leading + sign)',
      }),
    ),
    'language-code': t.Optional(
      t.String({
        description:
          'The language to playback the verification code in, available languages are: <ul> <li>de - German</li> <li>en - English</li> <li>es - Spanish</li> <li>fr - French</li> <li>it - Italian</li> <li>pt - Portuguese</li> <li>ru - Russian</li> </ul>',
        default: 'en',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Limit the total number of calls allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
        default: 3,
      }),
    ),
    'limit-ttl': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
        default: 1,
      }),
    ),
    number: t.String({ description: 'The phone number to send the verification code to' }),
    'playback-delay': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The delay in milliseconds between the playback of each security code',
        default: 800,
      }),
    ),
    'security-code': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Pass in your own security code. This is useful if you have implemented TOTP or similar 2FA methods. If not set then we will generate a secure random code',
      }),
    ),
  }),
} as const

export type PhoneVerifyModel = {
  [k in keyof typeof PhoneVerifyModel]: UnwrapSchema<(typeof PhoneVerifyModel)[k]>
}
