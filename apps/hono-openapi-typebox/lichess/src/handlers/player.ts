import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { VariantKeySchema, SpeedSchema, OpeningExplorerPlayerSchema } from '../components'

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
            schema: resolver(toStandardSchemaV1(OpeningExplorerPlayerSchema)),
            examples: { default: { $ref: '#/components/examples/openingExplorer-player.json' } },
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
      '503': {
        description: 'The indexing queue is full. Try again later.',
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        player: Type.String(),
        color: Type.Union([Type.Literal('white'), Type.Literal('black')]),
        variant: Type.Optional(Type.Intersect([VariantKeySchema], { default: 'standard' })),
        fen: Type.Optional(Type.String()),
        play: Type.Optional(Type.String({ default: '' })),
        speeds: Type.Optional(Type.Array(SpeedSchema)),
        modes: Type.Optional(
          Type.Array(Type.Union([Type.Literal('casual'), Type.Literal('rated')])),
        ),
        since: Type.Optional(Type.String({ default: '1952-01' })),
        until: Type.Optional(Type.String({ default: '3000-12' })),
        moves: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        recentGames: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '8' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 8,
              () => 'must be <= 8',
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
