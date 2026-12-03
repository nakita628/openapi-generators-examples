import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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

export const wordJsonHandler = new Hono()
  .get(
    '/word.json/:word/audio',
    describeRoute({
      description:
        'The metadata includes a time-expiring fileUrl which allows reading the audio file directly from the API.  Currently only audio pronunciations from the American Heritage Dictionary in mp3 format are supported.',
      operationId: 'getAudio',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(AudioFileSchema).array()) } },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches audio metadata for a word.',
      tags: ['word'],
    }),
    validator('param', type({ word: 'string' })),
    validator(
      'query',
      type({
        'useCanonical?': "'false' | 'true'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/definitions',
    describeRoute({
      operationId: 'getDefinitions',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(DefinitionSchema).array()) } },
          description: 'No response was specified',
        },
      },
      summary: 'Return definitions for a word',
      tags: ['word'],
    }),
    validator('param', type({ word: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'partOfSpeech?': type.enumerated(
          'noun',
          'adjective',
          'verb',
          'adverb',
          'interjection',
          'pronoun',
          'preposition',
          'abbreviation',
          'affix',
          'article',
          'auxiliary-verb',
          'conjunction',
          'definite-article',
          'family-name',
          'given-name',
          'idiom',
          'imperative',
          'noun-plural',
          'noun-posessive',
          'past-participle',
          'phrasal-prefix',
          'proper-noun',
          'proper-noun-plural',
          'proper-noun-posessive',
          'suffix',
          'verb-intransitive',
          'verb-transitive',
        ),
        'includeRelated?': 'string',
        'sourceDictionaries?': "'all' | 'ahd-5' | 'century' | 'wiktionary' | 'webster' | 'wordnet'",
        'useCanonical?': "'false' | 'true'",
        'includeTags?': "'false' | 'true'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/etymologies',
    describeRoute({
      operationId: 'getEtymologies',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type('string[]')) } },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches etymology data',
      tags: ['word'],
    }),
    validator('param', type({ word: 'string' })),
    validator('query', type({ 'useCanonical?': "'false' | 'true'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/examples',
    describeRoute({
      operationId: 'getExamples',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ExampleSearchResultsSchema) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns examples for a word',
      tags: ['word'],
    }),
    validator('param', type({ word: 'string' })),
    validator(
      'query',
      type({
        'includeDuplicates?': "'false' | 'true'",
        'useCanonical?': "'false' | 'true'",
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/frequency',
    describeRoute({
      operationId: 'getWordFrequency',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(FrequencySummarySchema) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns word usage over time',
      tags: ['word'],
    }),
    validator('param', type({ word: 'string' })),
    validator(
      'query',
      type({
        'useCanonical?': "'false' | 'true'",
        'startYear?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'endYear?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/hyphenation',
    describeRoute({
      operationId: 'getHyphenation',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(SyllableSchema).array()) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns syllable information for a word',
      tags: ['word'],
    }),
    validator('param', type({ word: 'string' })),
    validator(
      'query',
      type({
        'useCanonical?': "'false' | 'true'",
        'sourceDictionary?': "'ahd-5' | 'century' | 'wiktionary' | 'webster' | 'wordnet'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/phrases',
    describeRoute({
      operationId: 'getPhrases',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(BigramSchema).array()) } },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches bi-gram phrases for a word',
      tags: ['word'],
    }),
    validator('param', type({ word: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'wlmi?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'useCanonical?': "'false' | 'true'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/pronunciations',
    describeRoute({
      operationId: 'getTextPronunciations',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(TextPronSchema).array()) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns text pronunciations for a given word',
      tags: ['word'],
    }),
    validator('param', type({ word: 'string' })),
    validator(
      'query',
      type({
        'useCanonical?': "'false' | 'true'",
        'sourceDictionary?':
          "'ahd-5' | 'century' | 'cmu' | 'macmillan' | 'wiktionary' | 'webster' | 'wordnet'",
        'typeFormat?': "'ahd-5' | 'arpabet' | 'gcide-diacritical' | 'IPA'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/relatedWords',
    describeRoute({
      operationId: 'getRelatedWords',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(RelatedSchema).array()) } },
          description: 'No response was specified',
        },
      },
      summary: 'Given a word as a string, returns relationships from the Word Graph',
      tags: ['word'],
    }),
    validator('param', type({ word: 'string' })),
    validator(
      'query',
      type({
        'useCanonical?': "'false' | 'true'",
        'relationshipTypes?': type.enumerated(
          'synonym',
          'antonym',
          'variant',
          'equivalent',
          'cross-reference',
          'related-word',
          'rhyme',
          'form',
          'etymologically-related-term',
          'hypernym',
          'hyponym',
          'inflected-form',
          'primary',
          'same-context',
          'verb-form',
          'verb-stem',
          'has_topic',
        ),
        'limitPerRelationshipType?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/scrabbleScore',
    describeRoute({
      operationId: 'getScrabbleScore',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ),
            },
          },
          description: 'No response was specified',
        },
      },
      summary: 'Returns the Scrabble score for a word',
      tags: ['word'],
    }),
    validator('param', type({ word: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/topExample',
    describeRoute({
      operationId: 'getTopExample',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ExampleSchema) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns a top example for a word',
      tags: ['word'],
    }),
    validator('param', type({ word: 'string' })),
    validator('query', type({ 'useCanonical?': "'false' | 'true'" })),
    (c) => { throw new Error('Not implemented') },
  )
