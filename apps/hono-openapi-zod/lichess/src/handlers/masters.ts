import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.string()),
              example: 'bad request: illegal move e2e5: illegal uci move',
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        fen: z.string().exactOptional(),
        play: z.string().default('').exactOptional(),
        since: z.string().default('1952-01').exactOptional(),
        until: z.string().default('3000-12').exactOptional(),
        moves: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(12)
          .exactOptional(),
        topGames: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(15),
          )
          .default(15)
          .exactOptional(),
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
              schema: resolver(z.string().meta({ description: 'Game PGN' })),
              examples: {
                pgn: { $ref: '#/components/examples/openingExplorer-otbMasterGame.pgn' },
              },
            },
          },
        },
        '404': {
          description: 'There is no game with this id.',
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ gameId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
