import { t, type UnwrapSchema } from 'elysia'

export const RegisterModel = {
  accountCreateQuery: t.Object({
    email: t.String({ format: 'email' }),
    password: t.String(),
    cgu: t.Boolean(),
    firstname: t.Optional(t.String()),
    lastname: t.Optional(t.String()),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  }),
} as const

export type RegisterModel = {
  [k in keyof typeof RegisterModel]: UnwrapSchema<(typeof RegisterModel)[k]>
}
