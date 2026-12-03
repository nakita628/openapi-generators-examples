import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      ratings: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1000),
                v.literal(1200),
                v.literal(1400),
                v.literal(1600),
                v.literal(1800),
                v.literal(2000),
                v.literal(2200),
                v.literal(2500),
              ]),
            ),
          ),
        ),
      ),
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
            v.metadata({ type: 'integer', maximum: 4 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(4),
          ),
          '4',
        ),
        v.metadata({ default: 4 }),
      ),
      recentGames: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 4 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(4),
          ),
          '4',
        ),
        v.metadata({ default: 4 }),
      ),
      history: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
