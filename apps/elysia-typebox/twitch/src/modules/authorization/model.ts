import { t, type UnwrapSchema } from 'elysia'

export const AuthorizationModel = {
  getAuthorizationByUserQuery: t.Object({ user_id: t.Array(t.String()) }),
} as const

export type AuthorizationModel = {
  [k in keyof typeof AuthorizationModel]: UnwrapSchema<(typeof AuthorizationModel)[k]>
}
