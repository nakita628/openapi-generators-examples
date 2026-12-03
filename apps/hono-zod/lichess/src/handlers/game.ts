import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const gameHandler = new Hono().get(
  '/game/export/:gameId',
  sValidator('param', z.object({ gameId: z.string().length(8) })),
  sValidator(
    'query',
    z.object({
      moves: z.stringbool().default(true).exactOptional(),
      pgnInJson: z.stringbool().default(false).exactOptional(),
      tags: z.stringbool().default(true).exactOptional(),
      clocks: z.stringbool().default(true).exactOptional(),
      evals: z.stringbool().default(true).exactOptional(),
      accuracy: z.stringbool().default(false).exactOptional(),
      opening: z.stringbool().default(true).exactOptional(),
      division: z.stringbool().default(true).exactOptional(),
      literate: z.stringbool().default(false).exactOptional(),
      withBookmarked: z.stringbool().default(false).exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      accept: z
        .enum(['application/x-chess-pgn', 'application/json'])
        .default('application/x-chess-pgn')
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
