import { t, type UnwrapSchema } from 'elysia'

export const ForgotPasswordModel = {
  ForgotPasswordBody: t.Object(
    { username: t.String({ description: 'Your username.' }) },
    { example: { username: '0F6pKiiuca' } },
  ),
  VerifyForgotPasswordBody: t.Object(
    {
      activation_token: t.String({ description: 'Your email activation token.' }),
      password: t.String({ description: 'Your new password.' }),
      subaccount_id: t.Number({ description: 'Your subaccount id.' }),
    },
    {
      example: {
        activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
        password: '0F6pKiiuca',
        subaccount_id: 54,
      },
    },
  ),
} as const

export type ForgotPasswordModel = {
  [k in keyof typeof ForgotPasswordModel]: UnwrapSchema<(typeof ForgotPasswordModel)[k]>
}
