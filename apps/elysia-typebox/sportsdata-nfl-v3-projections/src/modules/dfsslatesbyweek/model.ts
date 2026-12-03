import { t, type UnwrapSchema } from 'elysia'
import { DfsSlateSchema } from '../../components/schemas'

export const DfsslatesbyweekModel = {
  DfsSlatesByWeekParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  DfsSlatesByWeekResponse200: t.Array(DfsSlateSchema),
} as const

export type DfsslatesbyweekModel = {
  [k in keyof typeof DfsslatesbyweekModel]: UnwrapSchema<(typeof DfsslatesbyweekModel)[k]>
}
