import { t, type UnwrapSchema } from 'elysia'

export const FindmatchesModel = {
  get_find_matchesQuery: t.Object({
    teamA: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    teamB: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  }),
} as const

export type FindmatchesModel = {
  [k in keyof typeof FindmatchesModel]: UnwrapSchema<(typeof FindmatchesModel)[k]>
}
