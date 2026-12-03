import { t, type UnwrapSchema } from 'elysia'

export const OpenaiModel = {
  detailsQuery: t.Object({ ids: t.String() }),
  searchQuery: t.Object({
    query: t.Optional(t.String()),
    price_min: t.Optional(t.Number()),
    price_max: t.Optional(t.Number()),
    similar_to_id: t.Optional(t.String()),
    num_results: t.Optional(t.String()),
  }),
} as const

export type OpenaiModel = { [k in keyof typeof OpenaiModel]: UnwrapSchema<(typeof OpenaiModel)[k]> }
