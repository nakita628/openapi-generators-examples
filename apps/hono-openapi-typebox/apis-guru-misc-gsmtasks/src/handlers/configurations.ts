import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PaginatedConfigurationSerializerV2ListSchema } from '../components'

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

export const configurationsHandler = new Hono().get(
  '/configurations/',
  describeRoute({
    operationId: 'configurations_list',
    responses: {
      '200': {
        content: {
          'application/json; version=2.4.13': {
            schema: resolver(toStandardSchemaV1(PaginatedConfigurationSerializerV2ListSchema)),
          },
          'application/xlsx; version=2.4.13': {
            schema: resolver(toStandardSchemaV1(PaginatedConfigurationSerializerV2ListSchema)),
          },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }],
    tags: ['configurations'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        cursor: Type.Optional(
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
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        page_size: Type.Optional(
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
