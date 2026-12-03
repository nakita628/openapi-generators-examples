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

export const wordlistHandler = new Hono()
  .get(
    '/wordlist/:source_lang/:filters_advanced',
    describeRoute({
      description:
        'Use this to apply more complex filters to the [list of words](documentation/glossary?term=wordlist). For example, you may only want to filter out words for which all [senses](documentation/glossary?term=sense) match the filter, or only its \'prime sense\'. You can also filter by word length or match by substring (prefix). \n\n  <div id="wordlist_advanced"></div>\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WordlistSchema)) } },
          description: 'Successful response.',
        },
        '400': {
          description:
            'disjoint sets of word_length values (eg <3>10); filter has no values; total number of filters > 20; filters and excludes values can not be the same; source_lang and translations can not be same; word_length conflicts with prefix length.',
        },
        '404': {
          description:
            'No entries is found matching supplied filters or lang or filters is not recognized.\n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve list of words for category with advanced options',
      tags: ['Wordlist'],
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
          filters_advanced: Type.Optional(
            Type.String({ default: 'lexicalCategory=Noun;domains=sport' }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          exclude: Type.Optional(Type.String()),
          exclude_senses: Type.Optional(Type.String()),
          exclude_prime_senses: Type.Optional(Type.String()),
          word_length: Type.Optional(Type.String({ default: '>5,<10' })),
          prefix: Type.Optional(Type.String({ default: 'goal' })),
          exact: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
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
    '/wordlist/:source_lang/:filters_basic',
    describeRoute({
      description:
        '\nUse this to retrieve a [list of words](documentation/glossary?term=wordlist) for particular [domain](documentation/glossary?term=domain), [lexical category](documentation/glossary?term=lexicalcategory), [register](documentation/glossary?term=registers) and/or [region](documentation/glossary?term=regions). View the full list of possible filters using the filters Utility endpoint.  The response only includes [headwords](documentation/glossary?term=headword), not all their possible [inflections](documentation/glossary?term=inflection). If you require a full [wordlist](documentation/glossary?term=wordlist) including [inflected forms](documentation/glossary?term=inflection), contact us and we can help.\n\n  <div id="wordlist"></div>\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WordlistSchema)) } },
          description: 'Successful response.',
        },
        '400': { description: 'filter has no values; total number of filters > 20.' },
        '404': {
          description:
            'No entries is found matching supplied filters or lang or filters is not recognized.\n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve a list of words in a category',
      tags: ['Wordlist'],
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
          filters_basic: Type.Optional(Type.String({ default: 'registers=Rare;domains=Art' })),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ limit: Type.Optional(Type.String()), offset: Type.Optional(Type.String()) }),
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
