import { t, type UnwrapSchema } from 'elysia'

export const PasswordChangeModel = {
  password_change_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type PasswordChangeModel = {
  [k in keyof typeof PasswordChangeModel]: UnwrapSchema<(typeof PasswordChangeModel)[k]>
}
