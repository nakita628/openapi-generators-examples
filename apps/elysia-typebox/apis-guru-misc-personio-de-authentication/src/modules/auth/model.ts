import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  postAuthQuery: t.Object({ client_id: t.String(), client_secret: t.String() }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
