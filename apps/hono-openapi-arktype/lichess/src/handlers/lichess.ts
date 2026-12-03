import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { VariantKeySchema, SpeedSchema, OpeningExplorerLichessSchema } from '../components'

export const lichessHandler = new Hono().get(
  '/lichess',
  describeRoute({
    operationId: 'openingExplorerLichess',
    summary: 'Lichess games',
    description:
      '**Endpoint: <https://explorer.lichess.org/lichess>**\n\nAggregated rated games from all Lichess players.\n\nExample: `curl https://explorer.lichess.org/lichess?variant=standard&speeds=blitz,rapid,classical&ratings=2200,2500&fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR%20w%20KQkq%20-%200%201`\n',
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
          'application/json': {
            schema: resolver(OpeningExplorerLichessSchema),
            examples: { default: { $ref: '#/components/examples/openingExplorer-lichess.json' } },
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
    },
  }),
  validator(
    'query',
    type({
      'variant?': VariantKeySchema,
      'fen?': 'string',
      'play?': 'string',
      'speeds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SpeedSchema).array(),
      ),
      'ratings?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1000 | 1200 | 1400 | 1600 | 1800 | 2000 | 2200 | 2500'),
        ).array(),
      ),
      'since?': 'string',
      'until?': 'string',
      'moves?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'topGames?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 4'),
      'recentGames?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 4'),
      'history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
