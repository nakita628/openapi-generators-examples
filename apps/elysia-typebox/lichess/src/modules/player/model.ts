import { t, type UnwrapSchema } from 'elysia'

export const PlayerModel = {
  openingExplorerPlayerQuery: t.Object({
    player: t.String(),
    color: t.UnionEnum(['white', 'black'], { default: undefined }),
    variant: t.Optional(
      t.UnionEnum(
        [
          'standard',
          'chess960',
          'crazyhouse',
          'antichess',
          'atomic',
          'horde',
          'kingOfTheHill',
          'racingKings',
          'threeCheck',
          'fromPosition',
        ],
        { default: 'standard' },
      ),
    ),
    fen: t.Optional(t.String()),
    play: t.Optional(t.String({ default: '' })),
    speeds: t.Optional(
      t.Array(
        t.UnionEnum(['ultraBullet', 'bullet', 'blitz', 'rapid', 'classical', 'correspondence'], {
          default: undefined,
        }),
      ),
    ),
    modes: t.Optional(t.Array(t.UnionEnum(['casual', 'rated'], { default: undefined }))),
    since: t.Optional(t.String({ default: '1952-01' })),
    until: t.Optional(t.String({ default: '3000-12' })),
    moves: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    recentGames: t.Optional(t.Integer({ maximum: 8, default: 8 })),
  }),
} as const

export type PlayerModel = { [k in keyof typeof PlayerModel]: UnwrapSchema<(typeof PlayerModel)[k]> }
