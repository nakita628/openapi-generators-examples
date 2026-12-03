import { t, type UnwrapSchema } from 'elysia'
import { FantasyPlayerSchema } from '../../components/schemas'

export const FantasyplayersidpModel = {
  IdpFantasyPlayersWithAdpParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
  }),
  IdpFantasyPlayersWithAdpResponse200: t.Array(FantasyPlayerSchema),
} as const

export type FantasyplayersidpModel = {
  [k in keyof typeof FantasyplayersidpModel]: UnwrapSchema<(typeof FantasyplayersidpModel)[k]>
}
