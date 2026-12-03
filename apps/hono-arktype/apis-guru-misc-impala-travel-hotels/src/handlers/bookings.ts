import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'start?': type({}),
        'end?': type({}),
        'created?': type({}),
        'updated?': type({}),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sortBy?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/bookings', sValidator('json', BookingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/bookings/:bookingId', sValidator('param', type({ bookingId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/bookings/:bookingId',
    sValidator('param', type({ bookingId: 'string' })),
    sValidator('json', UpdateBookingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/bookings/:bookingId', sValidator('param', type({ bookingId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/bookings/:bookingId/booking-contact',
    sValidator('param', type({ bookingId: 'string' })),
    sValidator('json', UpdateBookingContactRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
