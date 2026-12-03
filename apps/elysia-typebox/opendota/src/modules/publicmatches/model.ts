import { t, type UnwrapSchema } from 'elysia'

export const PublicmatchesModel = {
  get_public_matchesQuery: t.Object({
    less_than_match_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_rank: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    max_rank: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type PublicmatchesModel = {
  [k in keyof typeof PublicmatchesModel]: UnwrapSchema<(typeof PublicmatchesModel)[k]>
}
