import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'

export const SeasonleagueleadersModel = {
  LeagueLeadersBySeasonParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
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
  LeagueLeadersBySeasonResponse200: t.Array(PlayerSeasonSchema),
} as const

export type SeasonleagueleadersModel = {
  [k in keyof typeof SeasonleagueleadersModel]: UnwrapSchema<(typeof SeasonleagueleadersModel)[k]>
}
