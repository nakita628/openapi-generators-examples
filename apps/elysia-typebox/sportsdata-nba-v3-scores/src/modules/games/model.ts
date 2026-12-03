import { t, type UnwrapSchema } from 'elysia'
import { GameSchema } from '../../components/schemas'

export const GamesModel = {
  SchedulesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  SchedulesResponse200: t.Array(GameSchema),
} as const

export type GamesModel = { [k in keyof typeof GamesModel]: UnwrapSchema<(typeof GamesModel)[k]> }
