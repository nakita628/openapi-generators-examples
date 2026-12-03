import { t, type UnwrapSchema } from 'elysia'

export const SessionsModel = {
  postSessionsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  getSessionsSessionIdParams: t.Object({ sessionId: t.String() }),
  getSessionsSessionIdQuery: t.Object({ sessionResult: t.String() }),
  patchSessionsSessionIdParams: t.Object({ sessionId: t.String() }),
} as const

export type SessionsModel = {
  [k in keyof typeof SessionsModel]: UnwrapSchema<(typeof SessionsModel)[k]>
}
