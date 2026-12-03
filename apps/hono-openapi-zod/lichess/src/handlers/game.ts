import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GamePgnSchema, GameJsonSchema } from '../components'

export const gameHandler = new Hono().get(
  '/game/export/:gameId',
  describeRoute({
    operationId: 'gamePgn',
    summary: 'Export one game',
    description:
      'Download one game in either PGN or JSON format.\nOngoing games are delayed by 3 moves, as to prevent cheat bots from using this API.\n',
    tags: ['Games'],
    security: [],
    responses: {
      '200': {
        description: 'The game representation.',
        headers: { 'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } } },
        content: {
          'application/json': {
            schema: resolver(z.xor([GamePgnSchema, GameJsonSchema])),
            examples: {
              'application/x-chess-pgn': { $ref: '#/components/examples/games-exportOneGame.pgn' },
              'application/json': { $ref: '#/components/examples/games-exportOneGame.json' },
            },
          },
        },
      },
    },
  }),
  validator('param', z.object({ gameId: z.string().length(8) })),
  validator(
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
  validator(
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
