import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OpeningExplorerMastersSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(OpeningExplorerMastersSchema)),
              examples: { default: { $ref: '#/components/examples/openingExplorer-masters.json' } },
            },
          },
        },
        '400': {
          description: 'Invalid parameters, position or moves.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String())),
              example: 'bad request: illegal move e2e5: illegal uci move',
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fen: Type.Optional(Type.String()),
          play: Type.Optional(Type.String({ default: '' })),
          since: Type.Optional(Type.String({ default: '1952-01' })),
          until: Type.Optional(Type.String({ default: '3000-12' })),
          moves: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          topGames: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '15' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 15,
                () => 'must be <= 15',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
              schema: resolver(toStandardSchemaV1(Type.String({ description: 'Game PGN' }))),
              examples: {
                pgn: { $ref: '#/components/examples/openingExplorer-otbMasterGame.pgn' },
              },
            },
          },
        },
        '404': {
          description: 'There is no game with this id.',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ gameId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
