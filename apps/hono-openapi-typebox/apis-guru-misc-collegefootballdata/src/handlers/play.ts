import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PlayStatSchema, PlayStatTypeSchema, PlayTypeSchema } from '../components'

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

export const playHandler = new Hono()
  .get(
    '/play/stat/types',
    describeRoute({
      description: 'Type of play stats',
      operationId: 'getPlayStatTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayStatTypeSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Types of player play stats',
      tags: ['plays'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/play/stats',
    describeRoute({
      description: 'Gets player stats associated by play (limit 1000)',
      operationId: 'getPlayStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayStatSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Play stats by play',
      tags: ['plays'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          team: Type.Optional(Type.String()),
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
          athleteId: Type.Optional(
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
          statTypeId: Type.Optional(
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
          seasonType: Type.Optional(Type.String()),
          conference: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/play/types',
    describeRoute({
      description: 'Types of plays',
      operationId: 'getPlayTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayTypeSchema))),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Play types',
      tags: ['plays'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
