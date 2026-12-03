import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CancellationRequestSchema } from '../components'

export const bookingsHandler = new Hono()
  .get(
    '/bookings/cancel-reasons',
    sValidator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookings/:booking-reference/cancel',
    sValidator('param', type({ 'booking-reference': 'string' })),
    sValidator('header', type({ 'accept-language': 'string' })),
    sValidator('json', CancellationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookings/:booking-reference/cancel-quote',
    sValidator('param', type({ 'booking-reference': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
