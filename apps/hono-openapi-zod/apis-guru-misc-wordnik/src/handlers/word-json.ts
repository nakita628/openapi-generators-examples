import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { '*/*': { schema: resolver(z.array(AudioFileSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches audio metadata for a word.',
      tags: ['word'],
    }),
    validator('param', z.object({ word: z.string() })),
    validator(
      'query',
      z.object({
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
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
          content: { '*/*': { schema: resolver(z.array(DefinitionSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Return definitions for a word',
      tags: ['word'],
    }),
    validator('param', z.object({ word: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(200)
          .exactOptional(),
        partOfSpeech: z
          .enum([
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
          ])
          .exactOptional(),
        includeRelated: z.string().default('false').exactOptional(),
        sourceDictionaries: z
          .union([
            z.literal('all'),
            z.literal('ahd-5'),
            z.literal('century'),
            z.literal('wiktionary'),
            z.literal('webster'),
            z.literal('wordnet'),
          ])
          .exactOptional(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        includeTags: z.enum(['false', 'true']).default('false').exactOptional(),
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
          content: { '*/*': { schema: resolver(z.array(z.string())) } },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches etymology data',
      tags: ['word'],
    }),
    validator('param', z.object({ word: z.string() })),
    validator(
      'query',
      z.object({ useCanonical: z.enum(['false', 'true']).default('false').exactOptional() }),
    ),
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
    validator('param', z.object({ word: z.string() })),
    validator(
      'query',
      z.object({
        includeDuplicates: z.enum(['false', 'true']).default('false').exactOptional(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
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
    validator('param', z.object({ word: z.string() })),
    validator(
      'query',
      z.object({
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        startYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1800)
          .exactOptional(),
        endYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(2012)
          .exactOptional(),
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
          content: { '*/*': { schema: resolver(z.array(SyllableSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns syllable information for a word',
      tags: ['word'],
    }),
    validator('param', z.object({ word: z.string() })),
    validator(
      'query',
      z.object({
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        sourceDictionary: z
          .enum(['ahd-5', 'century', 'wiktionary', 'webster', 'wordnet'])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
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
          content: { '*/*': { schema: resolver(z.array(BigramSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches bi-gram phrases for a word',
      tags: ['word'],
    }),
    validator('param', z.object({ word: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        wlmi: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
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
          content: { '*/*': { schema: resolver(z.array(TextPronSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns text pronunciations for a given word',
      tags: ['word'],
    }),
    validator('param', z.object({ word: z.string() })),
    validator(
      'query',
      z.object({
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        sourceDictionary: z
          .enum(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet'])
          .exactOptional(),
        typeFormat: z.enum(['ahd-5', 'arpabet', 'gcide-diacritical', 'IPA']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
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
          content: { '*/*': { schema: resolver(z.array(RelatedSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Given a word as a string, returns relationships from the Word Graph',
      tags: ['word'],
    }),
    validator('param', z.object({ word: z.string() })),
    validator(
      'query',
      z.object({
        useCanonical: z.enum(['false', 'true']).default('false').exactOptional(),
        relationshipTypes: z
          .enum([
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
          ])
          .exactOptional(),
        limitPerRelationshipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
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
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
              ),
            },
          },
          description: 'No response was specified',
        },
      },
      summary: 'Returns the Scrabble score for a word',
      tags: ['word'],
    }),
    validator('param', z.object({ word: z.string() })),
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
    validator('param', z.object({ word: z.string() })),
    validator(
      'query',
      z.object({ useCanonical: z.enum(['false', 'true']).default('false').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
