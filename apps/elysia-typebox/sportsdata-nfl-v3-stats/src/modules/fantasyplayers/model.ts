import { t, type UnwrapSchema } from 'elysia'
import { FantasyPlayerSchema } from '../../components/schemas'

export const FantasyplayersModel = {
  FantasyPlayersWithAdpParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
  }),
  FantasyPlayersWithAdpResponse200: t.Array(FantasyPlayerSchema),
} as const

export type FantasyplayersModel = {
  [k in keyof typeof FantasyplayersModel]: UnwrapSchema<(typeof FantasyplayersModel)[k]>
}
