import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameRedZoneSchema } from '../../components/schemas'

export const PlayergameredzoneinsidefivestatsModel = {
  PlayerGameRedZoneStatsInsideFiveParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  PlayerGameRedZoneStatsInsideFiveResponse200: t.Array(PlayerGameRedZoneSchema),
} as const

export type PlayergameredzoneinsidefivestatsModel = {
  [k in keyof typeof PlayergameredzoneinsidefivestatsModel]: UnwrapSchema<
    (typeof PlayergameredzoneinsidefivestatsModel)[k]
  >
}
