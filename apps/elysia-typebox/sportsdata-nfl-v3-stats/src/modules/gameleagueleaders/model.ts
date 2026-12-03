import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameSchema } from '../../components/schemas'

export const GameleagueleadersModel = {
  LeagueLeadersByWeekParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    position: t.UnionEnum(
      ['ALL', 'OFFENSE', 'QB', 'RB', 'WR', 'TE', 'DEFENSE', 'DL', 'LB', 'DB', 'K'],
      { default: 'ALL' },
    ),
    column: t.UnionEnum(
      [
        'FantasyPoints',
        'PassingYards',
        'RushingYards',
        'Receptions',
        'Sacks',
        'Interceptions',
        'Touchdowns',
      ],
      { default: undefined },
    ),
  }),
  LeagueLeadersByWeekResponse200: t.Array(PlayerGameSchema),
} as const

export type GameleagueleadersModel = {
  [k in keyof typeof GameleagueleadersModel]: UnwrapSchema<(typeof GameleagueleadersModel)[k]>
}
