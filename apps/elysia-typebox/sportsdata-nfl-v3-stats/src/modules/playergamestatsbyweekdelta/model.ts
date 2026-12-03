import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameSchema } from '../../components/schemas'

export const PlayergamestatsbyweekdeltaModel = {
  PlayerGameStatsByWeekDeltaParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    minutes: t.String(),
  }),
  PlayerGameStatsByWeekDeltaResponse200: t.Array(PlayerGameSchema),
} as const

export type PlayergamestatsbyweekdeltaModel = {
  [k in keyof typeof PlayergamestatsbyweekdeltaModel]: UnwrapSchema<
    (typeof PlayergamestatsbyweekdeltaModel)[k]
  >
}
