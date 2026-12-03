import { t, type UnwrapSchema } from 'elysia'

export const PairModel = {
  get_pair_sim_jaccard_resourceParams: t.Object({ id2: t.String(), id1: t.String() }),
  get_pair_sim_jaccard_resourceQuery: t.Object({ object_category: t.Optional(t.String()) }),
} as const

export type PairModel = { [k in keyof typeof PairModel]: UnwrapSchema<(typeof PairModel)[k]> }
