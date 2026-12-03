import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.string()),
            example: 'bad request: illegal move e2e5: illegal uci move',
          },
        },
      },
      '503': {
        description: 'The indexing queue is full. Try again later.',
        content: { 'text/plain': { schema: resolver(v.string()) } },
      },
    },
  }),
  validator(
    'query',
    v.object({
      player: v.string(),
      color: v.picklist(['white', 'black']),
      variant: v.optional(VariantKeySchema, 'standard'),
      fen: v.optional(v.string()),
      play: v.optional(v.string(), ''),
      speeds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SpeedSchema),
        ),
      ),
      modes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['casual', 'rated'])),
        ),
      ),
      since: v.optional(v.string(), '1952-01'),
      until: v.optional(v.string(), '3000-12'),
      moves: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      recentGames: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 8 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(8),
          ),
          '8',
        ),
        v.metadata({ default: 8 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
