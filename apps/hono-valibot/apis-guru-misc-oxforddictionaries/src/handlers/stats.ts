import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const statsHandler = new Hono()
  .get(
    '/stats/frequency/ngrams/:source_lang/:corpus/:ngram-size/',
    sValidator(
      'param',
      v.object({
        source_lang: v.optional(v.string(), 'en'),
        corpus: v.optional(v.string(), 'nmc'),
        'ngram-size': v.optional(v.string(), '2'),
      }),
    ),
    sValidator(
      'query',
      v.object({
        tokens: v.optional(v.string(), 'a word'),
        contains: v.optional(v.string()),
        punctuation: v.optional(v.string()),
        format: v.optional(v.string(), 'oup'),
        minFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        maxFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        minDocumentFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        maxDocumentFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        collate: v.optional(v.string()),
        sort: v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '100',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/frequency/word/:source_lang/',
    sValidator('param', v.object({ source_lang: v.optional(v.string(), 'en') })),
    sValidator(
      'query',
      v.object({
        corpus: v.optional(v.string(), 'nmc'),
        wordform: v.optional(v.string()),
        trueCase: v.optional(v.string()),
        lemma: v.optional(v.string(), 'test'),
        lexicalCategory: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/frequency/words/:source_lang/',
    sValidator('param', v.object({ source_lang: v.optional(v.string(), 'en') })),
    sValidator(
      'query',
      v.object({
        corpus: v.optional(v.string(), 'nmc'),
        wordform: v.optional(v.string()),
        trueCase: v.optional(v.string()),
        lemma: v.optional(v.string(), 'test'),
        lexicalCategory: v.optional(v.string()),
        grammaticalFeatures: v.optional(v.string()),
        sort: v.optional(v.string()),
        collate: v.optional(v.string()),
        minFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        maxFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        minNormalizedFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        maxNormalizedFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '100',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
