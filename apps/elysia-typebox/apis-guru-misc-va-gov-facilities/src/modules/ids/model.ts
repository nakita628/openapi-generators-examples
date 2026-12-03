import { t, type UnwrapSchema } from 'elysia'

export const IdsModel = {
  getFacilityIdsQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(['health', 'cemetery', 'benefits', 'vet_center'], { default: undefined }),
    ),
  }),
} as const

export type IdsModel = { [k in keyof typeof IdsModel]: UnwrapSchema<(typeof IdsModel)[k]> }
