import { t, type UnwrapSchema } from 'elysia'

export const LogoutAllModel = {
  postByRealmLogoutAllParams: t.Object({ realm: t.String() }),
} as const

export type LogoutAllModel = {
  [k in keyof typeof LogoutAllModel]: UnwrapSchema<(typeof LogoutAllModel)[k]>
}
