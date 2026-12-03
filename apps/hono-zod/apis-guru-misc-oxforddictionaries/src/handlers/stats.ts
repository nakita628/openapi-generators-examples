import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statsHandler = new Hono()
  .get(
    '/stats/frequency/ngrams/:source_lang/:corpus/:ngram-size/',
    sValidator(
      'param',
      z.object({
        source_lang: z.string().default('en'),
        corpus: z.string().default('nmc'),
        'ngram-size': z.string().default('2'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        tokens: z.string().default('a word').exactOptional(),
        contains: z.string().exactOptional(),
        punctuation: z.string().exactOptional(),
        format: z.string().default('oup').exactOptional(),
        minFrequency: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        maxFrequency: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        minDocumentFrequency: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        maxDocumentFrequency: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        collate: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(100n).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        app_id: z.string().default('5037d509'),
        app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/frequency/word/:source_lang/',
    sValidator('param', z.object({ source_lang: z.string().default('en') })),
    sValidator(
      'query',
      z.object({
        corpus: z.string().default('nmc').exactOptional(),
        wordform: z.string().exactOptional(),
        trueCase: z.string().exactOptional(),
        lemma: z.string().default('test').exactOptional(),
        lexicalCategory: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        app_id: z.string().default('5037d509'),
        app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/frequency/words/:source_lang/',
    sValidator('param', z.object({ source_lang: z.string().default('en') })),
    sValidator(
      'query',
      z.object({
        corpus: z.string().default('nmc').exactOptional(),
        wordform: z.string().exactOptional(),
        trueCase: z.string().exactOptional(),
        lemma: z.string().default('test').exactOptional(),
        lexicalCategory: z.string().exactOptional(),
        grammaticalFeatures: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        collate: z.string().exactOptional(),
        minFrequency: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        maxFrequency: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        minNormalizedFrequency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxNormalizedFrequency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(100n).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        app_id: z.string().default('5037d509'),
        app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
