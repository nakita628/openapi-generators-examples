import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const titleHandler = new Hono()
  .get(
    '/title',
    sValidator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/title/search',
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/title/search',
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z.string().meta({ description: 'Title name' }).exactOptional(),
        militaryRank: z
          .stringbool()
          .meta({ description: 'Whether it should be a military rank' })
          .exactOptional(),
        fleetRank: z
          .stringbool()
          .meta({ description: 'Whether it should be a fleet rank' })
          .exactOptional(),
        religiousTitle: z
          .stringbool()
          .meta({ description: 'Whether it should be a religious title' })
          .exactOptional(),
        position: z
          .stringbool()
          .meta({ description: 'Whether it should be a position' })
          .exactOptional(),
        mirror: z
          .stringbool()
          .meta({ description: 'Whether this title should be from mirror universe' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
