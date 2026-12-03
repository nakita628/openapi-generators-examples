import { t, type UnwrapSchema } from 'elysia'

export const PromatchesModel = {
  get_pro_matchesQuery: t.Object({
    less_than_match_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type PromatchesModel = {
  [k in keyof typeof PromatchesModel]: UnwrapSchema<(typeof PromatchesModel)[k]>
}
