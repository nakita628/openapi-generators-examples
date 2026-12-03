import { t, type UnwrapSchema } from 'elysia'

export const LoginModel = {
  postLoginQuery: t.Object({ returnUrl: t.Optional(t.String()) }),
  postLoginBody: t.Form({
    username: t.Optional(t.String()),
    password: t.Optional(t.String()),
    rememberMe: t.Optional(t.String()),
  }),
} as const

export type LoginModel = { [k in keyof typeof LoginModel]: UnwrapSchema<(typeof LoginModel)[k]> }
