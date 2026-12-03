import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const draftHandler = new Hono()
  .get(
    '/draft/picks',
    sValidator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        nflTeam: z.string().exactOptional(),
        college: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        position: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/draft/positions', (c) => { throw new Error('Not implemented') })
  .get('/draft/teams', (c) => { throw new Error('Not implemented') })
