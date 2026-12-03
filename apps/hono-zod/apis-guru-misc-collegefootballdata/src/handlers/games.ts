import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const gamesHandler = new Hono()
  .get(
    '/games',
    sValidator(
      'query',
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1869),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
        team: z.string().exactOptional(),
        home: z.string().exactOptional(),
        away: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        division: z.string().exactOptional(),
        id: z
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
    '/games/media',
    sValidator(
      'query',
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        mediaType: z.string().exactOptional(),
        classification: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/players',
    sValidator(
      'query',
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        category: z.string().exactOptional(),
        gameId: z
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
    '/games/teams',
    sValidator(
      'query',
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        gameId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        classification: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/weather',
    sValidator(
      'query',
      z.object({
        gameId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2001),
          )
          .exactOptional(),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        classification: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
