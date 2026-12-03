import { t, type UnwrapSchema } from 'elysia'

export const SessionModel = {
  get_session_createParams: t.Object({ name: t.String() }),
  get_session_matchesParams: t.Object({ name: t.String() }),
} as const

export type SessionModel = {
  [k in keyof typeof SessionModel]: UnwrapSchema<(typeof SessionModel)[k]>
}
