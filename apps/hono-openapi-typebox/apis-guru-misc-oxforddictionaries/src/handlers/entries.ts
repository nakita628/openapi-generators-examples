import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RetrieveEntrySchema, SentencesResultsSchema, ThesaurusSchema } from '../components'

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

export const entriesHandler = new Hono()
  .get(
    '/entries/:source_language/:word_id/sentences',
    describeRoute({
      description:
        '\nUse this to retrieve sentences extracted from  corpora which show how a word is used in the language. This is available for English and Spanish. For English, the sentences are linked to the correct [sense](documentation/glossary?term=sense) of the word in the dictionary. In Spanish, they are linked at the [headword](documentation/glossary?term=headword) level.\n  <div id="sentences"></div>\n',
      externalDocs: { description: 'find more info here', url: 'https://helloreverb.com/about' },
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SentencesResultsSchema)) },
          },
          description: 'Successful response.',
        },
        '404': { description: 'No entry is found matching supplied id and source_language\n' },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve corpus sentences for a given word',
      tags: ['The Sentence Dictionary'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_language: Type.Union([Type.Literal('en'), Type.Literal('es')]),
          word_id: Type.Optional(Type.String({ default: 'ace' })),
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
    '/entries/:source_lang/:word_id',
    describeRoute({
      description:
        "\nUse this to retrieve definitions, [pronunciations](documentation/glossary?term=pronunciation), example sentences, [grammatical information](documentation/glossary?term=grammaticalfeatures) and [word origins](documentation/glossary?term=etymology). It only works for dictionary [headwords](documentation/glossary?term=headword), so you may need to use the [Lemmatron](documentation/glossary?term=lemma) first if your input is likely to be an [inflected](documentation/glossary?term=inflection) form (e.g., 'swimming'). This would return the linked [headword](documentation/glossary?term=headword) (e.g., 'swim') which you can then use in the Entries endpoint. Unless specified using a region filter, the default lookup will be the Oxford Dictionary of English (GB). \n  <div id=\"dictionary_entries\"></div>\n",
      externalDocs: { description: 'find more info here', url: 'https://helloreverb.com/about' },
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RetrieveEntrySchema)) },
          },
          description: 'Successful response.',
        },
        '404': {
          description:
            'No entry is found matching supplied id and source_lang or filters are not recognized\n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve dictionary information for a given word',
      tags: ['Dictionary entries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_lang: Type.Union([
            Type.Literal('en'),
            Type.Literal('es'),
            Type.Literal('lv'),
            Type.Literal('hi'),
            Type.Literal('sw'),
            Type.Literal('ta'),
            Type.Literal('gu'),
            Type.Literal('fr'),
          ]),
          word_id: Type.Optional(Type.String({ default: 'ace' })),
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
    '/entries/:source_lang/:word_id/antonyms',
    describeRoute({
      description:
        '\nRetrieve words that are opposite in meaning to the input word ([antonym](documentation/glossary?term=thesaurus)).\n\n  <div id="antonyms"></div>\n',
      externalDocs: { description: 'find more info here', url: 'https://helloreverb.com/about' },
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThesaurusSchema)) },
          },
          description: 'Successful response.',
        },
        '404': {
          description:
            'No entry is found matching supplied id and source_lang or filters are not recognized\n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve words that mean the opposite',
      tags: ['Thesaurus'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_lang: Type.Literal('en'),
          word_id: Type.Optional(Type.String({ default: 'ace' })),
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
    '/entries/:source_lang/:word_id/regions=:region',
    describeRoute({
      description:
        '\nUSe this filter to restrict the lookup to either our Oxford Dictionary of English (GB) or New Oxford American Dictionary (US).\n',
      externalDocs: { description: 'find more info here', url: 'https://helloreverb.com/about' },
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RetrieveEntrySchema)) },
          },
          description: 'Successful response.',
        },
        '404': {
          description:
            'no entry is found matching supplied source_lang and id\nand/or that entry has no senses with translations in the target language. \n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Specify GB or US dictionary for English entry search',
      tags: ['Dictionary entries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_lang: Type.Literal('en'),
          word_id: Type.Optional(Type.String({ default: 'ace' })),
          region: Type.Union([Type.Literal('gb'), Type.Literal('us')]),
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
    '/entries/:source_lang/:word_id/synonyms',
    describeRoute({
      description:
        '\nUse this to retrieve words that are similar in meaning to the input word ([synonym](documentation/glossary?term=synonym)).\n\n  <div id="synonyms"></div>\n',
      externalDocs: { description: 'find more info here', url: 'https://helloreverb.com/about' },
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThesaurusSchema)) },
          },
          description: 'Successful response.',
        },
        '404': {
          description:
            'No entry is found matching supplied id and source_lang or filters are not recognized\n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve words that are similar',
      tags: ['Thesaurus'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_lang: Type.Literal('en'),
          word_id: Type.Optional(Type.String({ default: 'ace' })),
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
    '/entries/:source_lang/:word_id/synonyms;antonyms',
    describeRoute({
      description:
        '\nRetrieve available [synonyms](documentation/glossary?term=thesaurus) and [antonyms](documentation/glossary?term=thesaurus) for a given word and language. \n\n  <div id="synonyms_and_antonyms"></div>\n',
      externalDocs: { description: 'find more info here', url: 'https://helloreverb.com/about' },
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThesaurusSchema)) },
          },
          description: 'Successful response.',
        },
        '404': {
          description:
            'No entry is found matching supplied id and source_lang or filters are not recognized\n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve synonyms and antonyms for a given word',
      tags: ['Thesaurus'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_lang: Type.Literal('en'),
          word_id: Type.Optional(Type.String({ default: 'ace' })),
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
    '/entries/:source_lang/:word_id/:filters',
    describeRoute({
      description:
        "\nUse filters to limit the [entry](documentation/glossary?term=entry) information that is returned. For example, you may only require definitions and not everything else, or just [pronunciations](documentation/glossary?term=pronunciation). The full list of filters can be retrieved from the filters Utility endpoint. You can also specify values within the filter using '='. For example 'grammaticalFeatures=singular'. Filters can also be combined using a semicolon.\n\n  <div id=\"dictionary_entries_filters\"></div>\n",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RetrieveEntrySchema)) },
          },
          description: 'Successful response.',
        },
        '404': {
          description:
            'no entry is found matching supplied source_lang and id\nand/or that entry has no senses with translations in the target language. \n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Apply filters to response',
      tags: ['Dictionary entries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_lang: Type.Union([
            Type.Literal('en'),
            Type.Literal('es'),
            Type.Literal('lv'),
            Type.Literal('hi'),
            Type.Literal('sw'),
            Type.Literal('ta'),
            Type.Literal('gu'),
            Type.Literal('fr'),
          ]),
          word_id: Type.Optional(Type.String({ default: 'ace' })),
          filters: Type.Optional(
            Type.String({ default: 'grammaticalFeatures=singular,past;lexicalCategory=noun' }),
          ),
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
    '/entries/:source_translation_language/:word_id/translations=:target_translation_language',
    describeRoute({
      description:
        '\nUse this to return translations for a given word. In the event that a word in the dataset does not have a direct translation, the response will be a [definition](documentation/glossary?term=entry) in the target language.\n\n  <div id="translation"></div>\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RetrieveEntrySchema)) },
          },
          description:
            "Successful response. In case word doesn't have a direct translation a response would be definitions.",
        },
        '400': { description: 'any of target languages is unknown' },
        '404': {
          description:
            'no entry is found matching supplied source_lang and id\nand/or that entry has no senses with translations in the target language(s). \n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve translation for a given word',
      tags: ['Translation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          source_translation_language: Type.Union([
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
          word_id: Type.Optional(Type.String({ default: 'change' })),
          target_translation_language: Type.Union([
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
