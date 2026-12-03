import { t, type UnwrapSchema } from 'elysia'

export const PasswordResetModel = {
  password_reset_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type PasswordResetModel = {
  [k in keyof typeof PasswordResetModel]: UnwrapSchema<(typeof PasswordResetModel)[k]>
}
