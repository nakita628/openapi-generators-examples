import { t, type UnwrapSchema } from 'elysia'

export const ClearRealmCacheModel = {
  postByRealmClearRealmCacheParams: t.Object({ realm: t.String() }),
} as const

export type ClearRealmCacheModel = {
  [k in keyof typeof ClearRealmCacheModel]: UnwrapSchema<(typeof ClearRealmCacheModel)[k]>
}
