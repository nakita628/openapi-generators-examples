import { t, type UnwrapSchema } from 'elysia'

export const LoginModel = {
  getLoginSsoQuery: t.Object({
    returnUrl: t.Optional(t.String()),
    rememberMe: t.Optional(t.Boolean({ default: false })),
  }),
  postLoginQuery: t.Object({ returnUrl: t.Optional(t.String()) }),
  postLoginBody: t.Form({
    username: t.Optional(t.String()),
    password: t.Optional(t.String()),
    rememberMe: t.Optional(t.BooleanString()),
  }),
} as const

export type LoginModel = { [k in keyof typeof LoginModel]: UnwrapSchema<(typeof LoginModel)[k]> }
