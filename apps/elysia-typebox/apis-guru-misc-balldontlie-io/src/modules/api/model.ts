import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  allGamesExampleParametersQuery: t.Object({
    'seasons[]': t.Optional(t.String({ example: '2018' })),
    'team_ids[]': t.Optional(t.String({ example: '1' })),
  }),
  allPlayersSearchQuery: t.Object({ search: t.Optional(t.String({ example: 'lebron' })) }),
  allStatsExampleParametersQuery: t.Object({
    'season[]': t.Optional(t.String({ example: '2018' })),
    'player_ids[]': t.Optional(t.String({ example: '237' })),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
