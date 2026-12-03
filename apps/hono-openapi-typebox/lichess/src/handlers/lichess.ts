import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { VariantKeySchema, SpeedSchema, OpeningExplorerLichessSchema } from '../components'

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
            schema: resolver(toStandardSchemaV1(OpeningExplorerLichessSchema)),
            examples: { default: { $ref: '#/components/examples/openingExplorer-lichess.json' } },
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
        variant: Type.Optional(Type.Intersect([VariantKeySchema], { default: 'standard' })),
        fen: Type.Optional(Type.String()),
        play: Type.Optional(Type.String({ default: '' })),
        speeds: Type.Optional(Type.Array(SpeedSchema)),
        ratings: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal(0),
              Type.Literal(1000),
              Type.Literal(1200),
              Type.Literal(1400),
              Type.Literal(1600),
              Type.Literal(1800),
              Type.Literal(2000),
              Type.Literal(2200),
              Type.Literal(2500),
            ]),
          ),
        ),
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
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 4,
              () => 'must be <= 4',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        recentGames: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 4,
              () => 'must be <= 4',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        history: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
