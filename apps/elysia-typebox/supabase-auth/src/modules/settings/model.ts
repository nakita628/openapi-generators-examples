import { t, type UnwrapSchema } from 'elysia'

export const SettingsModel = {
  getSettingsResponse200: t.Object({
    disable_signup: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether new accounts can be created. (Valid for all providers.)',
      }),
    ),
    mailer_autoconfirm: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether new email addresses need to be confirmed before sign-in is possible.',
      }),
    ),
    phone_autoconfirm: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether new phone numbers need to be confirmed before sign-in is possible.',
      }),
    ),
    sms_provider: t.Optional(
      t.String({
        example: 'twilio',
        description: 'Which SMS provider is being used to send messages to phone numbers.',
      }),
    ),
    saml_enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether SAML is enabled on this API server. Defaults to false.',
      }),
    ),
    external: t.Optional(
      t.Object(
        {},
        {
          example: { github: true, apple: true, email: true, phone: true },
          description: 'Which external identity providers are enabled.',
        },
      ),
    ),
  }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
