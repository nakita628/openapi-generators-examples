import { t, type UnwrapSchema } from 'elysia'

export const SessionsModel = {
  addSessionsQuery: t.Object({ key: t.String(), token: t.String() }),
  getSessionsSocketQuery: t.Object({ key: t.String(), token: t.String() }),
  updateSessionsByIdSessionParams: t.Object({ idSession: t.String() }),
  updateSessionsByIdSessionQuery: t.Object({ key: t.String(), token: t.String() }),
  updateSessionsStatusByIdSessionParams: t.Object({ idSession: t.String() }),
  updateSessionsStatusByIdSessionQuery: t.Object({ key: t.String(), token: t.String() }),
} as const

export type SessionsModel = {
  [k in keyof typeof SessionsModel]: UnwrapSchema<(typeof SessionsModel)[k]>
}
