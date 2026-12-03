import { t, type UnwrapSchema } from 'elysia'

export const MastersModel = {
  openingExplorerMasterQuery: t.Object({
    fen: t.Optional(t.String()),
    play: t.Optional(t.String({ default: '' })),
    since: t.Optional(t.String({ default: '1952-01' })),
    until: t.Optional(t.String({ default: '3000-12' })),
    moves: t.Optional(t.Integer({ maximum: 9007199254740991, default: 12 })),
    topGames: t.Optional(t.Integer({ maximum: 15, default: 15 })),
  }),
  openingExplorerMasterGameParams: t.Object({ gameId: t.String() }),
} as const

export type MastersModel = {
  [k in keyof typeof MastersModel]: UnwrapSchema<(typeof MastersModel)[k]>
}
