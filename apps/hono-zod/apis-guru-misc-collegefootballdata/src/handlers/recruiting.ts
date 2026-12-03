import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const recruitingHandler = new Hono()
  .get(
    '/recruiting/groups',
    sValidator(
      'query',
      z.object({
        startYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2000),
          )
          .exactOptional(),
        endYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2000),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recruiting/players',
    sValidator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2000),
          )
          .exactOptional(),
        classification: z.string().default('HighSchool').exactOptional(),
        position: z.string().exactOptional(),
        state: z.string().exactOptional(),
        team: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recruiting/teams',
    sValidator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2000),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
