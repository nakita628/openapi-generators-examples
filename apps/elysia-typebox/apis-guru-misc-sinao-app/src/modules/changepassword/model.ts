import { t, type UnwrapSchema } from 'elysia'

export const ChangepasswordModel = {
  authChangepasswordQuery: t.Object({ forgotten_password_token: t.String(), password: t.String() }),
} as const

export type ChangepasswordModel = {
  [k in keyof typeof ChangepasswordModel]: UnwrapSchema<(typeof ChangepasswordModel)[k]>
}
