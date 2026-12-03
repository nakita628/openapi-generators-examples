import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BookingRequestSchema,
  UpdateBookingContactRequestSchema,
  UpdateBookingRequestSchema,
} from '../components'

export const bookingsHandler = new Hono()
  .get(
    '/bookings',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(Type.Object({})),
        end: Type.Optional(Type.Object({})),
        created: Type.Optional(Type.Object({})),
        updated: Type.Optional(Type.Object({})),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '100',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sortBy: Type.Optional(
          Type.String({ examples: ['createdAt:desc,updatedAt:asc'], default: 'createdAt:asc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/bookings', tbValidator('json', BookingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/bookings/:bookingId',
    tbValidator('param', Type.Object({ bookingId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookings/:bookingId',
    tbValidator('param', Type.Object({ bookingId: Type.String() })),
    tbValidator('json', UpdateBookingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookings/:bookingId',
    tbValidator('param', Type.Object({ bookingId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookings/:bookingId/booking-contact',
    tbValidator('param', Type.Object({ bookingId: Type.String() })),
    tbValidator('json', UpdateBookingContactRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
