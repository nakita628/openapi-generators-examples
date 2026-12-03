import { t, type UnwrapSchema } from 'elysia'

export const GroupByPathModel = {
  getByRealmGroupByPathByPathParams: t.Object({ realm: t.String(), path: t.String() }),
} as const

export type GroupByPathModel = {
  [k in keyof typeof GroupByPathModel]: UnwrapSchema<(typeof GroupByPathModel)[k]>
}
