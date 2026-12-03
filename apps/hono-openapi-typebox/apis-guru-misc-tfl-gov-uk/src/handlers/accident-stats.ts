import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema } from '../components'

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

export const accidentStatsHandler = new Hono().get(
  '/AccidentStats/:year',
  describeRoute({
    deprecated: false,
    operationId: 'AccidentStats_Get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema),
              ),
            ),
          },
          'text/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema),
              ),
            ),
          },
          'text/xml': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Gets all accident details for accidents occuring in the specified year',
    tags: ['AccidentStats'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        year: Codec(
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
