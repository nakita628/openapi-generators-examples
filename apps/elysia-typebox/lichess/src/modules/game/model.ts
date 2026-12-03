import { t, type UnwrapSchema } from 'elysia'
import { GameJsonSchema, GamePgnSchema } from '../../components/schemas'

export const GameModel = {
  gamePgnParams: t.Object({ gameId: t.String({ minLength: 8, maxLength: 8 }) }),
  gamePgnQuery: t.Object({
    moves: t.Optional(t.Boolean({ default: true })),
    pgnInJson: t.Optional(t.Boolean({ default: false })),
    tags: t.Optional(t.Boolean({ default: true })),
    clocks: t.Optional(t.Boolean({ default: true })),
    evals: t.Optional(t.Boolean({ default: true })),
    accuracy: t.Optional(t.Boolean({ default: false })),
    opening: t.Optional(t.Boolean({ default: true })),
    division: t.Optional(t.Boolean({ default: true })),
    literate: t.Optional(t.Boolean({ default: false })),
    withBookmarked: t.Optional(t.Boolean({ default: false })),
  }),
  gamePgnHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/x-chess-pgn', 'application/json'], {
        default: 'application/x-chess-pgn',
      }),
    ),
  }),
  gamePgnResponse200: t.Union([GamePgnSchema, GameJsonSchema]),
} as const

export type GameModel = { [k in keyof typeof GameModel]: UnwrapSchema<(typeof GameModel)[k]> }
