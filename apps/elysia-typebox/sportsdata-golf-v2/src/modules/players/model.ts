import { t, type UnwrapSchema } from 'elysia'
import { PlayerSchema } from '../../components/schemas'

export const PlayersModel = {
  PlayersParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  PlayersResponse200: t.Array(PlayerSchema),
} as const

export type PlayersModel = {
  [k in keyof typeof PlayersModel]: UnwrapSchema<(typeof PlayersModel)[k]>
}
