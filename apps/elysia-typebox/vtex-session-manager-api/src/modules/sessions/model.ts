import { t, type UnwrapSchema } from 'elysia'

export const SessionsModel = {
  GetSessionQuery: t.Object({ items: t.String({ example: 'namespace1.key1,namespace2.key2' }) }),
} as const

export type SessionsModel = {
  [k in keyof typeof SessionsModel]: UnwrapSchema<(typeof SessionsModel)[k]>
}
