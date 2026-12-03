import { t, type UnwrapSchema } from 'elysia'

export const SessionsModel = {
  deleteByRealmSessionsBySessionParams: t.Object({ realm: t.String(), session: t.String() }),
} as const

export type SessionsModel = {
  [k in keyof typeof SessionsModel]: UnwrapSchema<(typeof SessionsModel)[k]>
}
