import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const offersHandler = new Hono()
  .get(
    '/offers/lounges/:location',
    sValidator('param', type({ location: 'string' })),
    sValidator(
      'query',
      type({ 'cabinClass?': 'string', 'tierCode?': 'string', 'lang?': 'string' }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/seatmaps/:flightNumber/:origin/:destination/:date/:cabinClass',
    sValidator(
      'param',
      type({
        flightNumber: 'string',
        origin: 'string',
        destination: 'string',
        date: 'string',
        cabinClass: 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
