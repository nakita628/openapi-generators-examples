import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(OpeningExplorerMastersSchema)),
              examples: { default: { $ref: '#/components/examples/openingExplorer-masters.json' } },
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
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fen: Schema.optionalKey(Schema.String),
          play: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          since: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1952-01'))),
          until: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('3000-12'))),
          moves: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          topGames: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(15))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Game PGN' })),
              ),
              examples: {
                pgn: { $ref: '#/components/examples/openingExplorer-otbMasterGame.pgn' },
              },
            },
          },
        },
        '404': {
          description: 'There is no game with this id.',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ gameId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
