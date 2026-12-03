import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const docsHandler = new Hono().get(
  '/docs/schema/',
  describeRoute({
    description:
      'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
    operationId: 'docs_schema_retrieve',
    responses: {
      '200': {
        content: {
          'application/json; version=2.4.13': {
            schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
          },
          'application/vnd.oai.openapi+json; version=2.4.13': {
            schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
          },
          'application/vnd.oai.openapi; version=2.4.13': {
            schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
          },
          'application/yaml; version=2.4.13': {
            schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
          },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }, {}],
    tags: ['docs'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('yaml')])),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('de'),
            Type.Literal('en'),
            Type.Literal('es'),
            Type.Literal('et'),
            Type.Literal('fi'),
            Type.Literal('fr'),
            Type.Literal('it'),
            Type.Literal('lt'),
            Type.Literal('lv'),
            Type.Literal('pl'),
            Type.Literal('ru'),
            Type.Literal('sv'),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
