import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        start: v.optional(v.object({})),
        end: v.optional(v.object({})),
        created: v.optional(v.object({})),
        updated: v.optional(v.object({})),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sortBy: v.pipe(
          v.optional(v.string(), 'createdAt:asc'),
          v.metadata({ examples: ['createdAt:desc,updatedAt:asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/bookings', sValidator('json', BookingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/bookings/:bookingId', sValidator('param', v.object({ bookingId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/bookings/:bookingId',
    sValidator('param', v.object({ bookingId: v.string() })),
    sValidator('json', UpdateBookingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookings/:bookingId',
    sValidator('param', v.object({ bookingId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookings/:bookingId/booking-contact',
    sValidator('param', v.object({ bookingId: v.string() })),
    sValidator('json', UpdateBookingContactRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
