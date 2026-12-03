import { t, type UnwrapSchema } from 'elysia'

export const HiddenBasicAuthModel = {
  getHiddenBasicAuthByUserByPasswdParams: t.Object({ user: t.String(), passwd: t.String() }),
} as const

export type HiddenBasicAuthModel = {
  [k in keyof typeof HiddenBasicAuthModel]: UnwrapSchema<(typeof HiddenBasicAuthModel)[k]>
}
