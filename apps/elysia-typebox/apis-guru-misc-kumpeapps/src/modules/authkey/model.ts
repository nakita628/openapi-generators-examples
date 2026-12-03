import { t, type UnwrapSchema } from 'elysia'

export const AuthkeyModel = {
  authkey_getQuery: t.Object({
    username: t.String(),
    password: t.String(),
    otp: t.Optional(t.String()),
  }),
  authkey_putQuery: t.Object({ auth_key: t.String() }),
  authkey_postQuery: t.Object({
    username: t.String(),
    password: t.String(),
    otp: t.Optional(t.String()),
  }),
  authkey_patchQuery: t.Object({ auth_key: t.String(), comments: t.Optional(t.String()) }),
} as const

export type AuthkeyModel = {
  [k in keyof typeof AuthkeyModel]: UnwrapSchema<(typeof AuthkeyModel)[k]>
}
