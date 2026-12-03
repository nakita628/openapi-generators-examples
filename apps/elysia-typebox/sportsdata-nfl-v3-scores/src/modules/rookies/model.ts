import { t, type UnwrapSchema } from 'elysia'
import { PlayerSchema } from '../../components/schemas'

export const RookiesModel = {
  PlayerDetailsByRookieDraftYearParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  PlayerDetailsByRookieDraftYearResponse200: t.Array(PlayerSchema),
} as const

export type RookiesModel = {
  [k in keyof typeof RookiesModel]: UnwrapSchema<(typeof RookiesModel)[k]>
}
