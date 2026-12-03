import { t, type UnwrapSchema } from 'elysia'

export const ClearUserCacheModel = {
  postByRealmClearUserCacheParams: t.Object({ realm: t.String() }),
} as const

export type ClearUserCacheModel = {
  [k in keyof typeof ClearUserCacheModel]: UnwrapSchema<(typeof ClearUserCacheModel)[k]>
}
