import { t, type UnwrapSchema } from 'elysia'

export const RecordActionTrailsModel = { postRecord_action_trailsBody: t.Object({}) } as const

export type RecordActionTrailsModel = {
  [k in keyof typeof RecordActionTrailsModel]: UnwrapSchema<(typeof RecordActionTrailsModel)[k]>
}
