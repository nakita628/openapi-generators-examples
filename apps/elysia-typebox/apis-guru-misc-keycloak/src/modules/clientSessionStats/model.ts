import { t, type UnwrapSchema } from 'elysia'

export const ClientSessionStatsModel = {
  getByRealmClientSessionStatsParams: t.Object({ realm: t.String() }),
  getByRealmClientSessionStatsResponse2XX: t.Array(t.Object({})),
} as const

export type ClientSessionStatsModel = {
  [k in keyof typeof ClientSessionStatsModel]: UnwrapSchema<(typeof ClientSessionStatsModel)[k]>
}
