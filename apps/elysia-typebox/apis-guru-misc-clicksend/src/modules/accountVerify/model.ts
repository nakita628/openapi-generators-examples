import { t, type UnwrapSchema } from 'elysia'

export const AccountVerifyModel = {
  SendAccountActivationTokenBody: t.Object(
    {
      country: t.Optional(t.String()),
      type: t.Optional(t.String()),
      user_phone: t.Optional(t.String()),
    },
    { example: { country: 'US', type: 'sms', user_phone: '352-394-4199' } },
  ),
  VerifyNewAccountParams: t.Object({ activation_token: t.String() }),
} as const

export type AccountVerifyModel = {
  [k in keyof typeof AccountVerifyModel]: UnwrapSchema<(typeof AccountVerifyModel)[k]>
}
