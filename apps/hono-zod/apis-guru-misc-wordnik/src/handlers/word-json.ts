import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const wordJsonHandler = new Hono()
  .get(
    '/word.json/:word/audio',
    sValidator('param', z.object({ word: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ word: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ word: z.string() })),
    sValidator(
      'query',
      z.object({ useCanonical: z.enum(['false', 'true']).default('false').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/examples',
    sValidator('param', z.object({ word: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ word: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ word: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ word: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ word: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ word: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ word: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/topExample',
    sValidator('param', z.object({ word: z.string() })),
    sValidator(
      'query',
      z.object({ useCanonical: z.enum(['false', 'true']).default('false').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
