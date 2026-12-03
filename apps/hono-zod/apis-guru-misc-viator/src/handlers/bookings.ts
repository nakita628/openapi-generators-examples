import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CancellationRequestSchema } from '../components'

export const bookingsHandler = new Hono()
  .get(
    '/bookings/cancel-reasons',
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookings/:booking-reference/cancel',
    sValidator('param', z.object({ 'booking-reference': z.string() })),
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    sValidator('json', CancellationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookings/:booking-reference/cancel-quote',
    sValidator('param', z.object({ 'booking-reference': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
