import { t, type UnwrapSchema } from 'elysia'
import { PriorityEntitySchema } from '../../components/schemas'

export const PrioritiesModel = {
  GetPrioritiesQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.String(),
  }),
  GetPrioritiesResponse200: t.Array(PriorityEntitySchema),
} as const

export type PrioritiesModel = {
  [k in keyof typeof PrioritiesModel]: UnwrapSchema<(typeof PrioritiesModel)[k]>
}
