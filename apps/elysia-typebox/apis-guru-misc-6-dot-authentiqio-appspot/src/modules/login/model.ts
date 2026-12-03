import { t, type UnwrapSchema } from 'elysia'

export const LoginModel = {
  push_login_requestQuery: t.Object({ callback: t.String() }),
  push_login_requestResponse200: t.Object({
    status: t.Optional(t.String({ description: 'sent' })),
  }),
} as const

export type LoginModel = { [k in keyof typeof LoginModel]: UnwrapSchema<(typeof LoginModel)[k]> }
