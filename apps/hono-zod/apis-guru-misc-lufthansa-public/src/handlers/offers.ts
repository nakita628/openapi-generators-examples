import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const offersHandler = new Hono()
  .get(
    '/offers/lounges/:location',
    sValidator('param', z.object({ location: z.string() })),
    sValidator(
      'query',
      z.object({
        cabinClass: z.string().exactOptional(),
        tierCode: z.string().exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/seatmaps/:flightNumber/:origin/:destination/:date/:cabinClass',
    sValidator(
      'param',
      z.object({
        flightNumber: z.string(),
        origin: z.string(),
        destination: z.string(),
        date: z.string(),
        cabinClass: z.string(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
