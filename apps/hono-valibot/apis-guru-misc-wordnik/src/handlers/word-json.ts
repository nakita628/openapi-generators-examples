import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const wordJsonHandler = new Hono()
  .get(
    '/word.json/:word/audio',
    sValidator('param', v.object({ word: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ word: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ word: v.string() })),
    sValidator(
      'query',
      v.object({ useCanonical: v.optional(v.picklist(['false', 'true']), 'false') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/examples',
    sValidator('param', v.object({ word: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ word: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ word: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ word: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ word: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ word: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ word: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/topExample',
    sValidator('param', v.object({ word: v.string() })),
    sValidator(
      'query',
      v.object({ useCanonical: v.optional(v.picklist(['false', 'true']), 'false') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
