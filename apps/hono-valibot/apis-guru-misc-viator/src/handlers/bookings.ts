import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CancellationRequestSchema } from '../components'

export const bookingsHandler = new Hono()
  .get(
    '/bookings/cancel-reasons',
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookings/:booking-reference/cancel',
    sValidator('param', v.object({ 'booking-reference': v.string() })),
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    sValidator('json', CancellationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookings/:booking-reference/cancel-quote',
    sValidator('param', v.object({ 'booking-reference': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
