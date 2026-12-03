import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BookingRequestSchema,
  UpdateBookingContactRequestSchema,
  UpdateBookingRequestSchema,
} from '../components'

export const bookingsHandler = new Hono()
  .get(
    '/bookings',
    sValidator(
      'query',
      z.object({
        start: z.object({}).exactOptional(),
        end: z.object({}).exactOptional(),
        created: z.object({}).exactOptional(),
        updated: z.object({}).exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        sortBy: z
          .string()
          .default('createdAt:asc')
          .meta({ examples: ['createdAt:desc,updatedAt:asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/bookings', sValidator('json', BookingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/bookings/:bookingId', sValidator('param', z.object({ bookingId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/bookings/:bookingId',
    sValidator('param', z.object({ bookingId: z.string() })),
    sValidator('json', UpdateBookingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookings/:bookingId',
    sValidator('param', z.object({ bookingId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookings/:bookingId/booking-contact',
    sValidator('param', z.object({ bookingId: z.string() })),
    sValidator('json', UpdateBookingContactRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
