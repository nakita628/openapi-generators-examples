import { t, type UnwrapSchema } from 'elysia'
import { PlayerSchema, PlayerDetailSchema } from '../../components/schemas'

export const PlayersModel = {
  PlayerDetailsByAvailableParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
  }),
  PlayerDetailsByAvailableResponse200: t.Array(PlayerSchema),
  PlayerDetailsByTeamParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    team: t.String(),
  }),
  PlayerDetailsByTeamResponse200: t.Array(PlayerDetailSchema),
} as const

export type PlayersModel = {
  [k in keyof typeof PlayersModel]: UnwrapSchema<(typeof PlayersModel)[k]>
}
