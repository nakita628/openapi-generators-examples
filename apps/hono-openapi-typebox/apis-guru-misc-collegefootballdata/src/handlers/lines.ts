import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GameLinesSchema } from '../components'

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

export const linesHandler = new Hono().get(
  '/lines',
  describeRoute({
    description: 'Closing betting lines',
    operationId: 'getLines',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(GameLinesSchema))) },
        },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Betting lines',
    tags: ['betting'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        gameId: Type.Optional(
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
        year: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 2013,
              () => 'must be >= 2013',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        week: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 16,
              () => 'must be <= 16',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        seasonType: Type.Optional(Type.String({ default: 'regular' })),
        team: Type.Optional(Type.String()),
        home: Type.Optional(Type.String()),
        away: Type.Optional(Type.String()),
        conference: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
