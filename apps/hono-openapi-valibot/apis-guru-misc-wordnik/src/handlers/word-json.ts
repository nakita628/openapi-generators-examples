import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { '*/*': { schema: resolver(v.array(AudioFileSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches audio metadata for a word.',
      tags: ['word'],
    }),
    validator('param', v.object({ word: v.string() })),
    validator(
      'query',
      v.object({
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
          content: { '*/*': { schema: resolver(v.array(DefinitionSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Return definitions for a word',
      tags: ['word'],
    }),
    validator('param', v.object({ word: v.string() })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
        partOfSpeech: v.optional(
          v.picklist([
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
          ]),
        ),
        includeRelated: v.optional(v.string(), 'false'),
        sourceDictionaries: v.optional(
          v.union([
            v.literal('all'),
            v.literal('ahd-5'),
            v.literal('century'),
            v.literal('wiktionary'),
            v.literal('webster'),
            v.literal('wordnet'),
          ]),
        ),
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
        includeTags: v.optional(v.picklist(['false', 'true']), 'false'),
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
          content: { '*/*': { schema: resolver(v.array(v.string())) } },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches etymology data',
      tags: ['word'],
    }),
    validator('param', v.object({ word: v.string() })),
    validator(
      'query',
      v.object({ useCanonical: v.optional(v.picklist(['false', 'true']), 'false') }),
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
    validator('param', v.object({ word: v.string() })),
    validator(
      'query',
      v.object({
        includeDuplicates: v.optional(v.picklist(['false', 'true']), 'false'),
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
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
    validator('param', v.object({ word: v.string() })),
    validator(
      'query',
      v.object({
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
        startYear: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1800',
          ),
          v.metadata({ default: 1800 }),
        ),
        endYear: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '2012',
          ),
          v.metadata({ default: 2012 }),
        ),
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
          content: { '*/*': { schema: resolver(v.array(SyllableSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns syllable information for a word',
      tags: ['word'],
    }),
    validator('param', v.object({ word: v.string() })),
    validator(
      'query',
      v.object({
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
        sourceDictionary: v.optional(
          v.picklist(['ahd-5', 'century', 'wiktionary', 'webster', 'wordnet']),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
          content: { '*/*': { schema: resolver(v.array(BigramSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches bi-gram phrases for a word',
      tags: ['word'],
    }),
    validator('param', v.object({ word: v.string() })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        wlmi: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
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
          content: { '*/*': { schema: resolver(v.array(TextPronSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns text pronunciations for a given word',
      tags: ['word'],
    }),
    validator('param', v.object({ word: v.string() })),
    validator(
      'query',
      v.object({
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
        sourceDictionary: v.optional(
          v.picklist(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet']),
        ),
        typeFormat: v.optional(v.picklist(['ahd-5', 'arpabet', 'gcide-diacritical', 'IPA'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
          content: { '*/*': { schema: resolver(v.array(RelatedSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Given a word as a string, returns relationships from the Word Graph',
      tags: ['word'],
    }),
    validator('param', v.object({ word: v.string() })),
    validator(
      'query',
      v.object({
        useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
        relationshipTypes: v.optional(
          v.picklist([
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
          ]),
        ),
        limitPerRelationshipType: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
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
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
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
    validator('param', v.object({ word: v.string() })),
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
    validator('param', v.object({ word: v.string() })),
    validator(
      'query',
      v.object({ useCanonical: v.optional(v.picklist(['false', 'true']), 'false') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
