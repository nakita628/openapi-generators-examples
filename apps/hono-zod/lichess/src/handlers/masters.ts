import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const mastersHandler = new Hono()
  .get(
    '/masters',
    sValidator(
      'query',
      z.object({
        fen: z.string().exactOptional(),
        play: z.string().default('').exactOptional(),
        since: z.string().default('1952-01').exactOptional(),
        until: z.string().default('3000-12').exactOptional(),
        moves: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(12)
          .exactOptional(),
        topGames: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(15),
          )
          .default(15)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/masters/pgn/:gameId', sValidator('param', z.object({ gameId: z.string() })), (c) => { throw new Error('Not implemented') })
