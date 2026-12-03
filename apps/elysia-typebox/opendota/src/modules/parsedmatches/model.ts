import { t, type UnwrapSchema } from 'elysia'

export const ParsedmatchesModel = {
  get_parsed_matchesQuery: t.Object({
    less_than_match_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type ParsedmatchesModel = {
  [k in keyof typeof ParsedmatchesModel]: UnwrapSchema<(typeof ParsedmatchesModel)[k]>
}
