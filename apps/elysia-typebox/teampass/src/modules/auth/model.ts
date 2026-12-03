import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  authLogoutResponse200: t.Object({
    error: t.Optional(t.Boolean()),
    message: t.Optional(t.String()),
  }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
