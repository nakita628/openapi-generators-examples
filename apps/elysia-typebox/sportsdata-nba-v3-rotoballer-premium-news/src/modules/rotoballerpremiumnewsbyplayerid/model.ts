import { t, type UnwrapSchema } from 'elysia'
import { NewsSchema } from '../../components/schemas'

export const RotoballerpremiumnewsbyplayeridModel = {
  PremiumNewsByPlayerParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    playerid: t.String(),
  }),
  PremiumNewsByPlayerResponse200: t.Array(NewsSchema),
} as const

export type RotoballerpremiumnewsbyplayeridModel = {
  [k in keyof typeof RotoballerpremiumnewsbyplayeridModel]: UnwrapSchema<
    (typeof RotoballerpremiumnewsbyplayeridModel)[k]
  >
}
