import { t, type UnwrapSchema } from 'elysia'
import { GameSchema } from '../../components/schemas'

export const GamesbyweekModel = {
  GamesByWeekParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  GamesByWeekResponse200: t.Array(GameSchema),
} as const

export type GamesbyweekModel = {
  [k in keyof typeof GamesbyweekModel]: UnwrapSchema<(typeof GamesbyweekModel)[k]>
}
