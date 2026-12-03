import { t, type UnwrapSchema } from 'elysia'

export const ResetPasswordModel = {
  postResetPasswordBody: t.Form({
    token: t.Optional(t.String()),
    username: t.Optional(t.String()),
    password: t.Optional(t.String()),
    passwordConfirmation: t.Optional(t.String()),
  }),
} as const

export type ResetPasswordModel = {
  [k in keyof typeof ResetPasswordModel]: UnwrapSchema<(typeof ResetPasswordModel)[k]>
}
