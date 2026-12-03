import { t, type UnwrapSchema } from 'elysia'

export const EnvironmentModel = {
  postEnvironmentWebhookSigningKeyRotateBody: t.Object(
    {
      webhook_signing_key: t.Optional(
        t.String({
          format: 'uuid',
          pattern:
            '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$',
          example: '8a27fe09-327c-43ec-8f75-b1f212904f45',
          description:
            'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postEnvironmentWebhookSigningKeyRotateResponse200: t.Object({
    data: t.Object({
      webhook_signing_key: t.String({
        example: '5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f',
        description: 'The new webhook signing key',
      }),
    }),
  }),
} as const

export type EnvironmentModel = {
  [k in keyof typeof EnvironmentModel]: UnwrapSchema<(typeof EnvironmentModel)[k]>
}
