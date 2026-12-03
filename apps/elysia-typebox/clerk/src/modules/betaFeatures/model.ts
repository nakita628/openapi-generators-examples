import { t, type UnwrapSchema } from 'elysia'

export const BetaFeaturesModel = {
  UpdateInstanceAuthConfigBody: t.Object(
    {
      restricted_to_allowlist: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
            default: false,
          }),
          t.Null(),
        ]),
      ),
      from_email_address: t.Optional(
        t.Union([
          t.String({
            description:
              'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
          }),
          t.Null(),
        ]),
      ),
      progressive_sign_up: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
          }),
          t.Null(),
        ]),
      ),
      test_mode: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  UpdateInstanceAuthConfigResponse200: t.Object({
    object: t.Optional(
      t.Literal('instance_settings', {
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    ),
    id: t.Optional(t.String()),
    restricted_to_allowlist: t.Optional(t.Boolean()),
    from_email_address: t.Optional(t.String()),
    progressive_sign_up: t.Optional(t.Boolean()),
    enhanced_email_deliverability: t.Optional(
      t.Boolean({
        description:
          "Deprecated. This setting is retired and no longer affects email delivery; all email is sent through the instance's configured email sending domain. The field is preserved for API compatibility only and will be removed in a future version.\n",
        deprecated: true,
      }),
    ),
  }),
  UpdateProductionInstanceDomainBody: t.Object(
    {
      home_url: t.Optional(
        t.String({
          description: 'The new home URL of the production instance e.g. https://www.example.com',
        }),
      ),
      is_secondary: t.Optional(
        t.Boolean({ description: 'Whether the domain is a secondary app.' }),
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type BetaFeaturesModel = {
  [k in keyof typeof BetaFeaturesModel]: UnwrapSchema<(typeof BetaFeaturesModel)[k]>
}
