import { t, type UnwrapSchema } from 'elysia'

export const SessionModel = {
  getSessionQuery: t.Object({ token: t.Optional(t.String()) }),
  postSessionBody: t.Object({ email: t.String(), password: t.String() }),
} as const

export type SessionModel = {
  [k in keyof typeof SessionModel]: UnwrapSchema<(typeof SessionModel)[k]>
}
