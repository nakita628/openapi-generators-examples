import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(type('string')),
            example: 'bad request: illegal move e2e5: illegal uci move',
          },
        },
      },
      '503': {
        description: 'The indexing queue is full. Try again later.',
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
    },
  }),
  validator(
    'query',
    type({
      player: 'string',
      color: "'white' | 'black'",
      'variant?': VariantKeySchema,
      'fen?': 'string',
      'play?': 'string',
      'speeds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SpeedSchema).array(),
      ),
      'modes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'casual' | 'rated'").array(),
      ),
      'since?': 'string',
      'until?': 'string',
      'moves?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'recentGames?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 8'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
