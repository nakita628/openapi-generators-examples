import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const offersHandler = new Hono()
  .get(
    '/offers/lounges/:location',
    sValidator('param', v.object({ location: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ cabinClass: v.string(), tierCode: v.string(), lang: v.string() })),
    ),
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/seatmaps/:flightNumber/:origin/:destination/:date/:cabinClass',
    sValidator(
      'param',
      v.object({
        flightNumber: v.string(),
        origin: v.string(),
        destination: v.string(),
        date: v.string(),
        cabinClass: v.string(),
      }),
    ),
    sValidator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
