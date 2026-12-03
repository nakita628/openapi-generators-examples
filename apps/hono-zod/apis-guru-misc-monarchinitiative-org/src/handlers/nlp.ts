import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const nlpHandler = new Hono()
  .get(
    '/nlp/annotate/',
    sValidator(
      'query',
      z.object({
        content: z.string().exactOptional(),
        include_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.stringbool().default(false).exactOptional(),
        include_abbreviation: z.stringbool().default(false).exactOptional(),
        include_acronym: z.stringbool().default(false).exactOptional(),
        include_numbers: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nlp/annotate/',
    sValidator(
      'query',
      z.object({
        content: z.string().exactOptional(),
        include_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.stringbool().default(false).exactOptional(),
        include_abbreviation: z.stringbool().default(false).exactOptional(),
        include_acronym: z.stringbool().default(false).exactOptional(),
        include_numbers: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nlp/annotate/entities',
    sValidator(
      'query',
      z.object({
        content: z.string().exactOptional(),
        include_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.stringbool().default(false).exactOptional(),
        include_abbreviation: z.stringbool().default(false).exactOptional(),
        include_acronym: z.stringbool().default(false).exactOptional(),
        include_numbers: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nlp/annotate/entities',
    sValidator(
      'query',
      z.object({
        content: z.string().exactOptional(),
        include_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.stringbool().default(false).exactOptional(),
        include_abbreviation: z.stringbool().default(false).exactOptional(),
        include_acronym: z.stringbool().default(false).exactOptional(),
        include_numbers: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
