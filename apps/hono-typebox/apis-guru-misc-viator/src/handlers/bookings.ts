import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CancellationRequestSchema } from '../components'

export const bookingsHandler = new Hono()
  .get(
    '/bookings/cancel-reasons',
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookings/:booking-reference/cancel',
    tbValidator('param', Type.Object({ 'booking-reference': Type.String() })),
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    tbValidator('json', CancellationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookings/:booking-reference/cancel-quote',
    tbValidator('param', Type.Object({ 'booking-reference': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
