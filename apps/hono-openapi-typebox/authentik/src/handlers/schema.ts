import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FormatEnumSchema,
  LangEnumSchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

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

export const schemaHandler = new Hono().get(
  '/schema/',
  describeRoute({
    operationId: 'schema_retrieve',
    description:
      'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
    tags: ['schema'],
    security: [{ authentik: [] }, {}],
    responses: {
      '200': {
        content: {
          'application/vnd.oai.openapi': {
            schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
          },
          'application/yaml': {
            schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
          },
          'application/vnd.oai.openapi+json': {
            schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
          },
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
          },
        },
        description: '',
      },
      '400': ValidationErrorResponseResponse,
      '403': GenericErrorResponseResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ format: Type.Optional(FormatEnumSchema), lang: Type.Optional(LangEnumSchema) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
