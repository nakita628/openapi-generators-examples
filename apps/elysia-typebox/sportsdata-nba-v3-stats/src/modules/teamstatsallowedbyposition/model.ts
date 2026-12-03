import { t, type UnwrapSchema } from 'elysia'
import { TeamSeasonSchema } from '../../components/schemas'

export const TeamstatsallowedbypositionModel = {
  TeamStatsAllowedByPositionParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  TeamStatsAllowedByPositionResponse200: t.Array(TeamSeasonSchema),
} as const

export type TeamstatsallowedbypositionModel = {
  [k in keyof typeof TeamstatsallowedbypositionModel]: UnwrapSchema<
    (typeof TeamstatsallowedbypositionModel)[k]
  >
}
