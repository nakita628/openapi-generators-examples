import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OpeningExplorerMastersSchema } from '../components'

export const mastersHandler = new Hono()
  .get(
    '/masters',
    describeRoute({
      operationId: 'openingExplorerMaster',
      summary: 'Masters database',
      description:
        '**Endpoint: <https://explorer.lichess.org/masters>**\n\nExample: `curl https://explorer.lichess.org/masters?play=d2d4,d7d5,c2c4,c7c6,c4d5`\n',
      tags: ['Opening Explorer'],
      servers: [
        { url: 'https://explorer.lichess.org' },
        { url: 'http://localhost:{port}', variables: { port: { default: '9002' } } },
      ],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'Opening statistics and game references for the position.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OpeningExplorerMastersSchema),
              examples: { default: { $ref: '#/components/examples/openingExplorer-masters.json' } },
            },
          },
        },
        '400': {
          description: 'Invalid parameters, position or moves.',
          content: {
            'text/plain': {
              schema: resolver(v.string()),
              example: 'bad request: illegal move e2e5: illegal uci move',
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        fen: v.optional(v.string()),
        play: v.optional(v.string(), ''),
        since: v.optional(v.string(), '1952-01'),
        until: v.optional(v.string(), '3000-12'),
        moves: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        topGames: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 15 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(15),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masters/pgn/:gameId',
    describeRoute({
      operationId: 'openingExplorerMasterGame',
      summary: 'OTB master game',
      description:
        '**Endpoint: `https://explorer.lichess.org/masters/pgn/{gameId}`**\n\nExample: `curl https://explorer.lichess.org/masters/pgn/aAbqI4ey`\n',
      tags: ['Opening Explorer'],
      servers: [
        { url: 'https://explorer.lichess.org' },
        { url: 'http://localhost:{port}', variables: { port: { default: '9002' } } },
      ],
      security: [{ OAuth2: [] }],
      responses: {
        '200': {
          description: 'The PGN representation of the game.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/x-chess-pgn': {
              schema: resolver(v.pipe(v.string(), v.description('Game PGN'))),
              examples: {
                pgn: { $ref: '#/components/examples/openingExplorer-otbMasterGame.pgn' },
              },
            },
          },
        },
        '404': {
          description: 'There is no game with this id.',
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator('param', v.object({ gameId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
