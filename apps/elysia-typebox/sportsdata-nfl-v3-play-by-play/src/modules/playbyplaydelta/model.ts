import { t, type UnwrapSchema } from 'elysia'
import { PlayByPlaySchema } from '../../components/schemas'

export const PlaybyplaydeltaModel = {
  PlayByPlayDeltaParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    minutes: t.String(),
  }),
  PlayByPlayDeltaResponse200: t.Array(PlayByPlaySchema),
} as const

export type PlaybyplaydeltaModel = {
  [k in keyof typeof PlaybyplaydeltaModel]: UnwrapSchema<(typeof PlaybyplaydeltaModel)[k]>
}
