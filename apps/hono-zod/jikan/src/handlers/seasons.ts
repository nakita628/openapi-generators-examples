import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const seasonsHandler = new Hono()
  .get(
    '/seasons/now',
    sValidator(
      'query',
      z.object({
        filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
        sfw: z.stringbool().exactOptional(),
        unapproved: z.stringbool().exactOptional(),
        continuing: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seasons/:year/:season',
    sValidator(
      'param',
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        season: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
        sfw: z.stringbool().exactOptional(),
        unapproved: z.stringbool().exactOptional(),
        continuing: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/seasons', (c) => { throw new Error('Not implemented') })
  .get(
    '/seasons/upcoming',
    sValidator(
      'query',
      z.object({
        filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
        sfw: z.stringbool().exactOptional(),
        unapproved: z.stringbool().exactOptional(),
        continuing: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
