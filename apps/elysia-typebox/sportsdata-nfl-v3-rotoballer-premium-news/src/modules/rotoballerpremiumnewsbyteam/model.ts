import { t, type UnwrapSchema } from 'elysia'
import { NewsSchema } from '../../components/schemas'

export const RotoballerpremiumnewsbyteamModel = {
  PremiumNewsByTeamParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    team: t.String(),
  }),
  PremiumNewsByTeamResponse200: t.Array(NewsSchema),
} as const

export type RotoballerpremiumnewsbyteamModel = {
  [k in keyof typeof RotoballerpremiumnewsbyteamModel]: UnwrapSchema<
    (typeof RotoballerpremiumnewsbyteamModel)[k]
  >
}
