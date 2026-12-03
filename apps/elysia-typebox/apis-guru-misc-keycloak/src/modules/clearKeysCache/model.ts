import { t, type UnwrapSchema } from 'elysia'

export const ClearKeysCacheModel = {
  postByRealmClearKeysCacheParams: t.Object({ realm: t.String() }),
} as const

export type ClearKeysCacheModel = {
  [k in keyof typeof ClearKeysCacheModel]: UnwrapSchema<(typeof ClearKeysCacheModel)[k]>
}
