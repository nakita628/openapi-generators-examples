import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { WordlistSchema } from '../components'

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

export const searchHandler = new Hono()
  .get(
    '/search/:source_lang',
    describeRoute({
      description:
        '\nUse this to retrieve possible [headword](documentation/glossary?term=headword) matches for a given string of text. The results are culculated using headword matching, fuzzy matching, and [lemmatization](documentation/glossary?term=lemma) \n\n  <div id="search"></div>\n',
      externalDocs: { description: 'find more info here', url: 'https://helloreverb.com/about' },
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WordlistSchema)) } },
          description: 'Successful response.',
        },
        '404': {
          description:
            'No entry is found matching supplied id and source_lang or filters are not recognized\n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve possible matches to input',
      tags: ['Search'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_lang: Type.Union([
            Type.Literal('en'),
            Type.Literal('es'),
            Type.Literal('hi'),
            Type.Literal('lv'),
            Type.Literal('sw'),
            Type.Literal('ta'),
            Type.Literal('gu'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ default: 'eye' })),
          prefix: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
          regions: Type.Optional(Type.String()),
          limit: Type.Optional(Type.String()),
          offset: Type.Optional(Type.String()),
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
    '/search/:source_search_language/translations=:target_search_language',
    describeRoute({
      description:
        '\nUse this to find matches in our translation dictionaries.\n\n  <div id="search_translation"></div>\n',
      externalDocs: { description: 'find more info here', url: 'https://helloreverb.com/about' },
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WordlistSchema)) } },
          description: 'Successful response.',
        },
        '404': {
          description:
            'No entry is found matching supplied id and source_lang or filters are not recognized\n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve possible translation matches to input',
      tags: ['Search'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_search_language: Type.Union([
            Type.Literal('en'),
            Type.Literal('es'),
            Type.Literal('nso'),
            Type.Literal('zu'),
            Type.Literal('ms'),
            Type.Literal('id'),
            Type.Literal('tn'),
            Type.Literal('ur'),
            Type.Literal('de'),
            Type.Literal('pt'),
          ]),
          target_search_language: Type.Union([
            Type.Literal('es'),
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ default: 'eye' })),
          prefix: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
          regions: Type.Optional(Type.String()),
          limit: Type.Optional(Type.String()),
          offset: Type.Optional(Type.String()),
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
