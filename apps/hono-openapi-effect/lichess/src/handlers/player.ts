import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { SpeedSchema, OpeningExplorerPlayerSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(OpeningExplorerPlayerSchema)),
            examples: { default: { $ref: '#/components/examples/openingExplorer-player.json' } },
          },
        },
      },
      '400': {
        description: 'Invalid parameters, position or moves.',
        content: {
          'text/plain': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            example: 'bad request: illegal move e2e5: illegal uci move',
          },
        },
      },
      '503': {
        description: 'The indexing queue is full. Try again later.',
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        player: Schema.String,
        color: Schema.Literals(['white', 'black']),
        variant: Schema.Literals([
          'standard',
          'chess960',
          'crazyhouse',
          'antichess',
          'atomic',
          'horde',
          'kingOfTheHill',
          'racingKings',
          'threeCheck',
          'fromPosition',
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
        fen: Schema.optionalKey(Schema.String),
        play: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        speeds: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(SpeedSchema)),
          ),
        ),
        modes: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['casual', 'rated']))),
          ),
        ),
        since: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1952-01'))),
        until: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('3000-12'))),
        moves: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        recentGames: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(8))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(8))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
