import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameRedZoneSchema } from '../../components/schemas'

export const PlayergameredzoneinsidetenstatsModel = {
  PlayerGameRedZoneStatsInsideTenParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  PlayerGameRedZoneStatsInsideTenResponse200: t.Array(PlayerGameRedZoneSchema),
} as const

export type PlayergameredzoneinsidetenstatsModel = {
  [k in keyof typeof PlayergameredzoneinsidetenstatsModel]: UnwrapSchema<
    (typeof PlayergameredzoneinsidetenstatsModel)[k]
  >
}
