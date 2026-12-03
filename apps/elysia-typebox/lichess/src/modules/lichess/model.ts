import { t, type UnwrapSchema } from 'elysia'

export const LichessModel = {
  openingExplorerLichessQuery: t.Object({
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
    ratings: t.Optional(
      t.Array(
        t.UnionEnum([0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500], { default: undefined }),
      ),
    ),
    since: t.Optional(t.String({ default: '1952-01' })),
    until: t.Optional(t.String({ default: '3000-12' })),
    moves: t.Optional(t.Integer({ maximum: 9007199254740991, default: 12 })),
    topGames: t.Optional(t.Integer({ maximum: 4, default: 4 })),
    recentGames: t.Optional(t.Integer({ maximum: 4, default: 4 })),
    history: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type LichessModel = {
  [k in keyof typeof LichessModel]: UnwrapSchema<(typeof LichessModel)[k]>
}
