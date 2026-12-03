import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  postAuthCertificateHeaders: t.Object({ 'x-api-key': t.Optional(t.String()) }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
