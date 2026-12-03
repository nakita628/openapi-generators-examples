import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PlaySchema } from '../components'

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

export const playsHandler = new Hono().get(
  '/plays',
  describeRoute({
    description: 'Get play data and results',
    operationId: 'getPlays',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PlaySchema))) },
        },
        description: 'successful operation',
      },
    },
    summary: 'Play by play data',
    tags: ['plays'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        seasonType: Type.Optional(Type.String({ default: 'regular' })),
        year: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 2001,
            () => 'must be >= 2001',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        week: Codec(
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
        team: Type.Optional(Type.String()),
        offense: Type.Optional(Type.String()),
        defense: Type.Optional(Type.String()),
        conference: Type.Optional(Type.String()),
        offenseConference: Type.Optional(Type.String()),
        defenseConference: Type.Optional(Type.String()),
        playType: Type.Optional(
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
        classification: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
