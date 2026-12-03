import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PlayWPSchema, PregameWPSchema } from '../components'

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

export const metricsHandler = new Hono()
  .get(
    '/metrics/wp',
    describeRoute({
      description: 'Win probability data',
      operationId: 'getWinProbabilityData',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PlayWPSchema))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Win probability chart data',
      tags: ['metrics'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          gameId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/wp/pregame',
    describeRoute({
      description: 'Pregame win probabilities',
      operationId: 'getPregameWinProbabilities',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PregameWPSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Pregame win probability data',
      tags: ['metrics'],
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
                (value) => Number(value) >= 2001,
                () => 'must be >= 2001',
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
          seasonType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
