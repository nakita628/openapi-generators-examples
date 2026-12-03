import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, HistoricalListingSchema } from '../components'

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

export const historyHandler = new Hono()
  .get(
    '/history/car/uk/:vrm',
    describeRoute({
      description:
        'The history API returns online listing history for a car identified by its VRM. History listings are sorted in the descending order of the listing date / last seen date',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(HistoricalListingSchema))),
            },
          },
          description: 'Online listing history for the given vrm',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Get a cars online listing history',
      tags: ['Cars History API'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ vrm: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_duplicates: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort_order: Type.Optional(
            Type.Union([
              Type.Literal('asc'),
              Type.Literal('desc'),
              Type.Literal('ASC'),
              Type.Literal('DESC'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/history/car/:vin',
    describeRoute({
      description:
        'The history API returns online listing history for a car identified by its VIN. History listings are sorted in the descending order of the listing date / last seen date',
      operationId: 'getCarHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(HistoricalListingSchema))),
            },
          },
          description: 'Online listing history for the given vin',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Get a cars online listing history',
      tags: ['Cars History API'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ vin: Type.String({ minLength: 10 }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_duplicates: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort_order: Type.Optional(
            Type.Union([
              Type.Literal('asc'),
              Type.Literal('desc'),
              Type.Literal('ASC'),
              Type.Literal('DESC'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
