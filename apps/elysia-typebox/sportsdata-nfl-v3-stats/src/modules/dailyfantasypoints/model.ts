import { t, type UnwrapSchema } from 'elysia'
import { DailyFantasyScoringSchema } from '../../components/schemas'

export const DailyfantasypointsModel = {
  DailyFantasyScoringParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    date: t.String(),
  }),
  DailyFantasyScoringResponse200: t.Array(DailyFantasyScoringSchema),
} as const

export type DailyfantasypointsModel = {
  [k in keyof typeof DailyfantasypointsModel]: UnwrapSchema<(typeof DailyfantasypointsModel)[k]>
}
