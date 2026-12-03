import { t, type UnwrapSchema } from 'elysia'
import { PlayerSchema } from '../../components/schemas'

export const PlayersModel = {
  PlayerDetailsByActiveParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: undefined }),
  }),
  PlayerDetailsByActiveResponse200: t.Array(PlayerSchema),
  PlayerDetailsByTeamParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: undefined }),
    team: t.String(),
  }),
  PlayerDetailsByTeamResponse200: t.Array(PlayerSchema),
} as const

export type PlayersModel = {
  [k in keyof typeof PlayersModel]: UnwrapSchema<(typeof PlayersModel)[k]>
}
