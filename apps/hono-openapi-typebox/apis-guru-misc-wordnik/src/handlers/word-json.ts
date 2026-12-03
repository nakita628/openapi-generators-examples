import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AudioFileSchema,
  BigramSchema,
  DefinitionSchema,
  ExampleSchema,
  ExampleSearchResultsSchema,
  FrequencySummarySchema,
  RelatedSchema,
  SyllableSchema,
  TextPronSchema,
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

export const wordJsonHandler = new Hono()
  .get(
    '/word.json/:word/audio',
    describeRoute({
      description:
        'The metadata includes a time-expiring fileUrl which allows reading the audio file directly from the API.  Currently only audio pronunciations from the American Heritage Dictionary in mp3 format are supported.',
      operationId: 'getAudio',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(AudioFileSchema))) } },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches audio metadata for a word.',
      tags: ['word'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ word: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          useCanonical: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
  .get(
    '/word.json/:word/definitions',
    describeRoute({
      operationId: 'getDefinitions',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(DefinitionSchema))) },
          },
          description: 'No response was specified',
        },
      },
      summary: 'Return definitions for a word',
      tags: ['word'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ word: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partOfSpeech: Type.Optional(
            Type.Union([
              Type.Literal('noun'),
              Type.Literal('adjective'),
              Type.Literal('verb'),
              Type.Literal('adverb'),
              Type.Literal('interjection'),
              Type.Literal('pronoun'),
              Type.Literal('preposition'),
              Type.Literal('abbreviation'),
              Type.Literal('affix'),
              Type.Literal('article'),
              Type.Literal('auxiliary-verb'),
              Type.Literal('conjunction'),
              Type.Literal('definite-article'),
              Type.Literal('family-name'),
              Type.Literal('given-name'),
              Type.Literal('idiom'),
              Type.Literal('imperative'),
              Type.Literal('noun-plural'),
              Type.Literal('noun-posessive'),
              Type.Literal('past-participle'),
              Type.Literal('phrasal-prefix'),
              Type.Literal('proper-noun'),
              Type.Literal('proper-noun-plural'),
              Type.Literal('proper-noun-posessive'),
              Type.Literal('suffix'),
              Type.Literal('verb-intransitive'),
              Type.Literal('verb-transitive'),
            ]),
          ),
          includeRelated: Type.Optional(Type.String({ default: 'false' })),
          sourceDictionaries: Type.Optional(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('ahd-5'),
              Type.Literal('century'),
              Type.Literal('wiktionary'),
              Type.Literal('webster'),
              Type.Literal('wordnet'),
            ]),
          ),
          useCanonical: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
          includeTags: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/etymologies',
    describeRoute({
      operationId: 'getEtymologies',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) } },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches etymology data',
      tags: ['word'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ word: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          useCanonical: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/examples',
    describeRoute({
      operationId: 'getExamples',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ExampleSearchResultsSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns examples for a word',
      tags: ['word'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ word: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeDuplicates: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
          useCanonical: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
          skip: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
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
  .get(
    '/word.json/:word/frequency',
    describeRoute({
      operationId: 'getWordFrequency',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(FrequencySummarySchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns word usage over time',
      tags: ['word'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ word: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          useCanonical: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
          startYear: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1800' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          endYear: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2012' }),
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
  .get(
    '/word.json/:word/hyphenation',
    describeRoute({
      operationId: 'getHyphenation',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(SyllableSchema))) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns syllable information for a word',
      tags: ['word'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ word: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          useCanonical: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
          sourceDictionary: Type.Optional(
            Type.Union([
              Type.Literal('ahd-5'),
              Type.Literal('century'),
              Type.Literal('wiktionary'),
              Type.Literal('webster'),
              Type.Literal('wordnet'),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
  .get(
    '/word.json/:word/phrases',
    describeRoute({
      operationId: 'getPhrases',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(BigramSchema))) } },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches bi-gram phrases for a word',
      tags: ['word'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ word: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          wlmi: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          useCanonical: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/pronunciations',
    describeRoute({
      operationId: 'getTextPronunciations',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(TextPronSchema))) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns text pronunciations for a given word',
      tags: ['word'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ word: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          useCanonical: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
          sourceDictionary: Type.Optional(
            Type.Union([
              Type.Literal('ahd-5'),
              Type.Literal('century'),
              Type.Literal('cmu'),
              Type.Literal('macmillan'),
              Type.Literal('wiktionary'),
              Type.Literal('webster'),
              Type.Literal('wordnet'),
            ]),
          ),
          typeFormat: Type.Optional(
            Type.Union([
              Type.Literal('ahd-5'),
              Type.Literal('arpabet'),
              Type.Literal('gcide-diacritical'),
              Type.Literal('IPA'),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
  .get(
    '/word.json/:word/relatedWords',
    describeRoute({
      operationId: 'getRelatedWords',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(RelatedSchema))) } },
          description: 'No response was specified',
        },
      },
      summary: 'Given a word as a string, returns relationships from the Word Graph',
      tags: ['word'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ word: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          useCanonical: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
          relationshipTypes: Type.Optional(
            Type.Union([
              Type.Literal('synonym'),
              Type.Literal('antonym'),
              Type.Literal('variant'),
              Type.Literal('equivalent'),
              Type.Literal('cross-reference'),
              Type.Literal('related-word'),
              Type.Literal('rhyme'),
              Type.Literal('form'),
              Type.Literal('etymologically-related-term'),
              Type.Literal('hypernym'),
              Type.Literal('hyponym'),
              Type.Literal('inflected-form'),
              Type.Literal('primary'),
              Type.Literal('same-context'),
              Type.Literal('verb-form'),
              Type.Literal('verb-stem'),
              Type.Literal('has_topic'),
            ]),
          ),
          limitPerRelationshipType: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
  .get(
    '/word.json/:word/scrabbleScore',
    describeRoute({
      operationId: 'getScrabbleScore',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns the Scrabble score for a word',
      tags: ['word'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ word: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/topExample',
    describeRoute({
      operationId: 'getTopExample',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ExampleSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns a top example for a word',
      tags: ['word'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ word: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          useCanonical: Type.Optional(
            Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
