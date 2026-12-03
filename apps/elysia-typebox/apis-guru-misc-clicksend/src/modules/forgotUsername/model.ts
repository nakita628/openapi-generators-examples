import { t, type UnwrapSchema } from 'elysia'

export const ForgotUsernameModel = {
  ForgotUsernameBody: t.Object(
    {
      country: t.Optional(
        t.String({
          description:
            'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
        }),
      ),
      email: t.Optional(
        t.String({ description: 'Your email. This is required if phone_number is not present.' }),
      ),
      phone_number: t.Optional(
        t.Number({ description: 'Your phone number. This is required if email is not present.' }),
      ),
    },
    { example: { country: 'US', phone_number: '3108147982' } },
  ),
} as const

export type ForgotUsernameModel = {
  [k in keyof typeof ForgotUsernameModel]: UnwrapSchema<(typeof ForgotUsernameModel)[k]>
}
