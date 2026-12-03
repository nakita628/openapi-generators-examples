import { t, type UnwrapSchema } from 'elysia'

export const BasicAuthModel = {
  getBasicAuthByUserByPasswdParams: t.Object({ user: t.String(), passwd: t.String() }),
} as const

export type BasicAuthModel = {
  [k in keyof typeof BasicAuthModel]: UnwrapSchema<(typeof BasicAuthModel)[k]>
}
