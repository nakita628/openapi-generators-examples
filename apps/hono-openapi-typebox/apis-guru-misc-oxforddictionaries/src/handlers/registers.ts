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

export const registersHandler = new Hono()
  .get(
    '/registers/:source_language',
    describeRoute({
      description:
        'Returns a list of the available [registers](documentation/glossary?term=registers) for a given monolingual language dataset.\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UtilityLabelsSchema)) },
          },
          description: 'Successful response.',
        },
        '404': { description: 'Unknown source_language.' },
        '500': { description: 'Internal Error. An error occurred while processing the data.' },
      },
      summary: 'Lists available registers in a  monolingual dataset',
      tags: ['Utility'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_language: Type.Union([
            Type.Literal('en'),
            Type.Literal('es'),
            Type.Literal('hi'),
            Type.Literal('id'),
            Type.Literal('lv'),
            Type.Literal('ms'),
            Type.Literal('sw'),
            Type.Literal('ur'),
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
  .get(
    '/registers/:source_register_language/:target_register_language',
    describeRoute({
      description:
        'Returns a list of the available [registers](documentation/glossary?term=registers) for a given bilingual language dataset.\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UtilityLabelsSchema)) },
          },
          description: 'Successful response.',
        },
        '400': { description: 'source_language and target_language are same.' },
        '404': { description: 'Unknown source_language and/or target_language.' },
        '500': { description: 'Internal Error. An error occurred while processing the data.' },
      },
      summary: 'Lists available registers in a bilingual dataset',
      tags: ['Utility'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_register_language: Type.Union([
            Type.Literal('en'),
            Type.Literal('es'),
            Type.Literal('ms'),
            Type.Literal('id'),
            Type.Literal('ur'),
            Type.Literal('de'),
            Type.Literal('pt'),
          ]),
          target_register_language: Type.Union([
            Type.Literal('es'),
            Type.Literal('en'),
            Type.Literal('nso'),
            Type.Literal('zu'),
            Type.Literal('ms'),
            Type.Literal('id'),
            Type.Literal('tn'),
            Type.Literal('ro'),
            Type.Literal('de'),
            Type.Literal('pt'),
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
