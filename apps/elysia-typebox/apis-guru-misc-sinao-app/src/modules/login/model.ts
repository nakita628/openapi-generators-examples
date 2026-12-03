import { t, type UnwrapSchema } from 'elysia'

export const LoginModel = {
  authLoginQuery: t.Object({ email: t.String({ format: 'email' }), password: t.String() }),
} as const

export type LoginModel = { [k in keyof typeof LoginModel]: UnwrapSchema<(typeof LoginModel)[k]> }
