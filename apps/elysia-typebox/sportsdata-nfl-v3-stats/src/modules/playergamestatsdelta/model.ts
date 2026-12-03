import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameSchema } from '../../components/schemas'

export const PlayergamestatsdeltaModel = {
  PlayerGameStatsDeltaParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    minutes: t.String(),
  }),
  PlayerGameStatsDeltaResponse200: t.Array(PlayerGameSchema),
} as const

export type PlayergamestatsdeltaModel = {
  [k in keyof typeof PlayergamestatsdeltaModel]: UnwrapSchema<(typeof PlayergamestatsdeltaModel)[k]>
}
