import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameRedZoneSchema } from '../../components/schemas'

export const PlayergameredzonestatsModel = {
  PlayerGameRedZoneStatsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  PlayerGameRedZoneStatsResponse200: t.Array(PlayerGameRedZoneSchema),
} as const

export type PlayergameredzonestatsModel = {
  [k in keyof typeof PlayergameredzonestatsModel]: UnwrapSchema<
    (typeof PlayergameredzonestatsModel)[k]
  >
}
