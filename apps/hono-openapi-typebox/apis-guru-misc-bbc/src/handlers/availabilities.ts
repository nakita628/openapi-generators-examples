import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, NitroSchema } from '../components'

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

export const availabilitiesHandler = new Hono().get(
  '/availabilities',
  describeRoute({
    description: 'Discover details of on-demand availability for programmes and their versions',
    operationId: 'listAvailability',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
        },
        description: 'Nitro response',
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'Discover details of on-demand availability for programmes and their versions',
    tags: ['feeds'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        sort: Type.Optional(Type.Literal('scheduled_start')),
        sort_direction: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')]),
        ),
        availability: Type.Optional(Type.Array(Type.Literal('available'))),
        descendants_of: Type.Optional(
          Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
        ),
        media_set: Type.Optional(Type.Array(Type.String())),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        territory: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('uk'), Type.Literal('nonuk'), Type.Literal('world')]),
          ),
        ),
        debug: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
