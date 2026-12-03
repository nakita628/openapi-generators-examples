import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const wordJsonHandler = new Hono()
  .get(
    '/word.json/:word/audio',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/topExample',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ word: Schema.String }))),
    sValidator(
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
