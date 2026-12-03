import { t, type UnwrapSchema } from 'elysia'
import { PlayerSchema } from '../../components/schemas'

export const PlayersModel = {
  PlayerDetailsByActiveParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
  }),
  PlayerDetailsByActiveResponse200: t.Array(PlayerSchema),
  PlayersByTeamParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    team: t.String(),
  }),
  PlayersByTeamResponse200: t.Array(PlayerSchema),
} as const

export type PlayersModel = {
  [k in keyof typeof PlayersModel]: UnwrapSchema<(typeof PlayersModel)[k]>
}
