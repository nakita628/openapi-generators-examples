import { t, type UnwrapSchema } from 'elysia'
import { PlayerOwnershipSchema } from '../../components/schemas'

export const PlayerownershipModel = {
  FantasyPlayerOwnershipPercentagesSeasonLongParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  FantasyPlayerOwnershipPercentagesSeasonLongResponse200: t.Array(PlayerOwnershipSchema),
} as const

export type PlayerownershipModel = {
  [k in keyof typeof PlayerownershipModel]: UnwrapSchema<(typeof PlayerownershipModel)[k]>
}
