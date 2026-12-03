import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const offersHandler = new Hono()
  .get(
    '/offers/lounges/:location',
    tbValidator('param', Type.Object({ location: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cabinClass: Type.Optional(Type.String()),
        tierCode: Type.Optional(Type.String()),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/seatmaps/:flightNumber/:origin/:destination/:date/:cabinClass',
    tbValidator(
      'param',
      Type.Object({
        flightNumber: Type.String(),
        origin: Type.String(),
        destination: Type.String(),
        date: Type.String(),
        cabinClass: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
