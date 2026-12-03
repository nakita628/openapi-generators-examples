import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UtilityLabelsSchema } from '../components'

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

export const lexicalcategoriesHandler = new Hono().get(
  '/lexicalcategories/:language',
  describeRoute({
    description:
      'Returns a list of available [lexical categories](documentation/glossary?term=lexicalcategory) for a given language dataset.\n',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UtilityLabelsSchema)) },
        },
        description: 'Successful response.',
      },
      '404': { description: 'Unknown language.' },
      '500': { description: 'Internal Error. An error occurred while processing the data.' },
    },
    summary: 'Lists available lexical categories in a dataset',
    tags: ['Utility'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        language: Type.Union([
          Type.Literal('es'),
          Type.Literal('en'),
          Type.Literal('lv'),
          Type.Literal('nso'),
          Type.Literal('zu'),
          Type.Literal('ms'),
          Type.Literal('id'),
          Type.Literal('tn'),
          Type.Literal('ur'),
          Type.Literal('hi'),
          Type.Literal('sw'),
          Type.Literal('ro'),
          Type.Literal('de'),
          Type.Literal('pt'),
          Type.Literal('ta'),
          Type.Literal('gu'),
        ]),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        app_id: Type.Optional(Type.String({ default: '5037d509' })),
        app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
