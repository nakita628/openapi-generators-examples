import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TotalSchema } from '../components'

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

export const statsHandler = new Hono()
  .post(
    '/stats/increment/:field',
    describeRoute({
      description: 'increment a statistics field',
      responses: { default: { description: 'OK' } },
      summary: 'Increments a statistics field',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ field: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String(),
          userId: Type.Optional(Type.String()),
          value: Type.Optional(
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
          date: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/series/:period/:fields',
    describeRoute({
      description:
        'Return a timeseries nested array containing date and value. Example: [[1406520000000,2],[1406606400000,34],[1406692800000,245],...]',
      responses: {
        default: {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Array(Type.Object({}))))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return a timeseries for a particular field',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          period: Type.Union([Type.Literal('day'), Type.Literal('month')]),
          fields: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          end: Type.Optional(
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
          query: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/total',
    describeRoute({
      responses: {
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(TotalSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns the total number of events for a particular field.',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.String(),
          query: Type.Optional(Type.String()),
          start: Type.Optional(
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
          end: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
