import { t, type UnwrapSchema } from 'elysia'

export const PasswordResetConfirmModel = {
  password_reset_confirm_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type PasswordResetConfirmModel = {
  [k in keyof typeof PasswordResetConfirmModel]: UnwrapSchema<(typeof PasswordResetConfirmModel)[k]>
}
