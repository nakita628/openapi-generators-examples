import { t, type UnwrapSchema } from 'elysia'
import { BoxScoreSchema } from '../../components/schemas'

export const RecentlyupdatedboxscoresModel = {
  LegacyBoxScoresDeltaCurrentWeekParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    minutes: t.String(),
  }),
  LegacyBoxScoresDeltaCurrentWeekResponse200: t.Array(BoxScoreSchema),
} as const

export type RecentlyupdatedboxscoresModel = {
  [k in keyof typeof RecentlyupdatedboxscoresModel]: UnwrapSchema<
    (typeof RecentlyupdatedboxscoresModel)[k]
  >
}
