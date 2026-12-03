import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/chapters',
    sValidator(
      'query',
      z.object({ access_token: z.string(), language: z.literal('hi').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number',
    sValidator(
      'param',
      z.object({
        chapter_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .default(1),
      }),
    ),
    sValidator(
      'query',
      z.object({ access_token: z.string(), language: z.literal('hi').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number/verses',
    sValidator(
      'param',
      z.object({
        chapter_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .default(1),
      }),
    ),
    sValidator(
      'query',
      z.object({ access_token: z.string(), language: z.literal('hi').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number/verses/:verse_number',
    sValidator(
      'param',
      z.object({
        chapter_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .default(1),
        verse_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .default(1),
      }),
    ),
    sValidator(
      'query',
      z.object({ access_token: z.string(), language: z.literal('hi').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verses',
    sValidator(
      'query',
      z.object({ access_token: z.string(), language: z.literal('hi').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
