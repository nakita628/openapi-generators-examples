import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatesmssandboxphonenumberModel = {
  GET_CreateSMSSandboxPhoneNumberQuery: t.Object({
    PhoneNumber: t.String({ pattern: '^(\\+[0-9]{8,}|[0-9]{0,9})$', maxLength: 20 }),
    LanguageCode: t.Optional(
      t.UnionEnum(
        [
          'en-US',
          'en-GB',
          'es-419',
          'es-ES',
          'de-DE',
          'fr-CA',
          'fr-FR',
          'it-IT',
          'ja-JP',
          'pt-BR',
          'kr-KR',
          'zh-CN',
          'zh-TW',
        ],
        { description: 'Supported language code for sending OTP message', default: undefined },
      ),
    ),
    Action: t.Literal('CreateSMSSandboxPhoneNumber'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_CreateSMSSandboxPhoneNumberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateSMSSandboxPhoneNumberQuery: t.Object({
    Action: t.Literal('CreateSMSSandboxPhoneNumber'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_CreateSMSSandboxPhoneNumberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatesmssandboxphonenumberModel = {
  [k in keyof typeof ActionCreatesmssandboxphonenumberModel]: UnwrapSchema<
    (typeof ActionCreatesmssandboxphonenumberModel)[k]
  >
}
