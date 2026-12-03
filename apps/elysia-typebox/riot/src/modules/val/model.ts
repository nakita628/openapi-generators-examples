import { t, type UnwrapSchema } from 'elysia'

export const ValModel = {
  valConsoleMatchV1GetMatchParams: t.Object({ matchId: t.String() }),
  valConsoleMatchV1GetMatchlistParams: t.Object({ puuid: t.String() }),
  valConsoleMatchV1GetMatchlistQuery: t.Object({
    platformType: t.UnionEnum(['playstation', 'xbox'], { default: undefined }),
  }),
  valConsoleMatchV1GetRecentParams: t.Object({
    queue: t.UnionEnum(
      [
        'console_unrated',
        'console_swiftplay',
        'console_hurm',
        'console_deathmatch',
        'console_competitive',
        'console_skirmish2v2',
        'console_skirmishascension1v1',
        'console_skirmishascension2v2',
        'console_abilitydraftarena',
      ],
      { default: undefined },
    ),
  }),
  valConsoleRankedV1GetLeaderboardParams: t.Object({ actId: t.String() }),
  valConsoleRankedV1GetLeaderboardQuery: t.Object({
    platformType: t.UnionEnum(['playstation', 'xbox'], { default: undefined }),
    startIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  valContentV1GetContentQuery: t.Object({ locale: t.Optional(t.String()) }),
  valMatchV1GetMatchParams: t.Object({ matchId: t.String() }),
  valMatchV1GetMatchlistParams: t.Object({ puuid: t.String() }),
  valMatchV1GetRecentParams: t.Object({
    queue: t.UnionEnum(
      [
        'competitive',
        'unrated',
        'spikerush',
        'tournamentmode',
        'deathmatch',
        'onefa',
        'ggteam',
        'hurm',
        'swiftplay',
        'skirmish2v2',
        'skirmishascension1v1',
        'skirmishascension2v2',
        'test',
        'abilitydraftarena',
      ],
      { default: undefined },
    ),
  }),
  valRankedV1GetLeaderboardParams: t.Object({ actId: t.String() }),
  valRankedV1GetLeaderboardQuery: t.Object({
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    startIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
} as const

export type ValModel = { [k in keyof typeof ValModel]: UnwrapSchema<(typeof ValModel)[k]> }
