import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { VariantKeySchema, SpeedSchema, OpeningExplorerPlayerSchema } from '../components'

export const playerHandler = new Hono().get(
  '/player',
  describeRoute({
    operationId: 'openingExplorerPlayer',
    summary: 'Player games',
    description:
      '**Endpoint: <https://explorer.lichess.org/player>**\n\nGames of a Lichess player.\n\nResponds with a stream of [newline delimited JSON](#description/streaming-with-nd-json). Will start indexing\non demand, immediately respond with the current results, and stream\nmore updates until indexing is complete. The stream is throttled\nand deduplicated. Empty lines may be sent to avoid timeouts.\n\nWill index new games at most once per minute, and revisit previously\nongoing games at most once every day.\n\nExample: `curl https://explorer.lichess.org/player?player=revoof&color=white&play=d2d4,d7d5&recentGames=1`\n',
    tags: ['Opening Explorer'],
    servers: [
      { url: 'https://explorer.lichess.org' },
      { url: 'http://localhost:{port}', variables: { port: { default: '9002' } } },
    ],
    security: [{ OAuth2: [] }],
    responses: {
      '200': {
        description: 'Opening statistics and game references for the position.',
        headers: { 'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } } },
        content: {
          'application/x-ndjson': {
            schema: resolver(OpeningExplorerPlayerSchema),
            examples: { default: { $ref: '#/components/examples/openingExplorer-player.json' } },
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
      '503': {
        description: 'The indexing queue is full. Try again later.',
        content: { 'text/plain': { schema: resolver(z.string()) } },
      },
    },
  }),
  validator(
    'query',
    z.object({
      player: z.string(),
      color: z.enum(['white', 'black']),
      variant: VariantKeySchema.default('standard').exactOptional(),
      fen: z.string().exactOptional(),
      play: z.string().default('').exactOptional(),
      speeds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SpeedSchema),
        )
        .exactOptional(),
      modes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['casual', 'rated'])),
        )
        .exactOptional(),
      since: z.string().default('1952-01').exactOptional(),
      until: z.string().default('3000-12').exactOptional(),
      moves: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      recentGames: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(8),
        )
        .default(8)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
