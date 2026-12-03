import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AudioFileSchema))) },
          },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches audio metadata for a word.',
      tags: ['word'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DefinitionSchema))) },
          },
          description: 'No response was specified',
        },
      },
      summary: 'Return definitions for a word',
      tags: ['word'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
          partOfSpeech: Schema.optionalKey(
            Schema.Literals([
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
          includeRelated: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          sourceDictionaries: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
              Schema.Literal('ahd-5'),
              Schema.Literal('century'),
              Schema.Literal('wiktionary'),
              Schema.Literal('webster'),
              Schema.Literal('wordnet'),
            ]),
          ),
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          includeTags: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))) },
          },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches etymology data',
      tags: ['word'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ExampleSearchResultsSchema)) },
          },
          description: 'No response was specified',
        },
      },
      summary: 'Returns examples for a word',
      tags: ['word'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDuplicates: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(FrequencySummarySchema)) },
          },
          description: 'No response was specified',
        },
      },
      summary: 'Returns word usage over time',
      tags: ['word'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          startYear: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1800))),
          endYear: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2012))),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SyllableSchema))) },
          },
          description: 'No response was specified',
        },
      },
      summary: 'Returns syllable information for a word',
      tags: ['word'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          sourceDictionary: Schema.optionalKey(
            Schema.Literals(['ahd-5', 'century', 'wiktionary', 'webster', 'wordnet']),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BigramSchema))) },
          },
          description: 'No response was specified',
        },
      },
      summary: 'Fetches bi-gram phrases for a word',
      tags: ['word'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
          wlmi: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TextPronSchema))) },
          },
          description: 'No response was specified',
        },
      },
      summary: 'Returns text pronunciations for a given word',
      tags: ['word'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          sourceDictionary: Schema.optionalKey(
            Schema.Literals([
              'ahd-5',
              'century',
              'cmu',
              'macmillan',
              'wiktionary',
              'webster',
              'wordnet',
            ]),
          ),
          typeFormat: Schema.optionalKey(
            Schema.Literals(['ahd-5', 'arpabet', 'gcide-diacritical', 'IPA']),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RelatedSchema))) },
          },
          description: 'No response was specified',
        },
      },
      summary: 'Given a word as a string, returns relationships from the Word Graph',
      tags: ['word'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          relationshipTypes: Schema.optionalKey(
            Schema.Literals([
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
          limitPerRelationshipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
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
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/topExample',
    describeRoute({
      operationId: 'getTopExample',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ExampleSchema)) } },
          description: 'No response was specified',
        },
      },
      summary: 'Returns a top example for a word',
      tags: ['word'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          useCanonical: Schema.Literals(['false', 'true']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
