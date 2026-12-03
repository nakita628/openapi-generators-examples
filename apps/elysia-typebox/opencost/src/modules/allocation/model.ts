import { t, type UnwrapSchema } from 'elysia'

export const AllocationModel = {
  getAllocationQuery: t.Object({
    window: t.String(),
    aggregate: t.Optional(t.String()),
    step: t.Optional(t.String()),
    accumulate: t.Optional(t.Boolean()),
  }),
} as const

export type AllocationModel = {
  [k in keyof typeof AllocationModel]: UnwrapSchema<(typeof AllocationModel)[k]>
}
