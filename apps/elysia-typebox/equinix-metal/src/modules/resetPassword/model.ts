import { t, type UnwrapSchema } from 'elysia'

export const ResetPasswordModel = {
  createPasswordResetTokenQuery: t.Object({ email: t.String() }),
} as const

export type ResetPasswordModel = {
  [k in keyof typeof ResetPasswordModel]: UnwrapSchema<(typeof ResetPasswordModel)[k]>
}
