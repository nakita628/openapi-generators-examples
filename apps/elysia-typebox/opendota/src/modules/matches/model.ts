import { t, type UnwrapSchema } from 'elysia'

export const MatchesModel = {
  get_matches_by_match_idParams: t.Object({ match_id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type MatchesModel = {
  [k in keyof typeof MatchesModel]: UnwrapSchema<(typeof MatchesModel)[k]>
}
