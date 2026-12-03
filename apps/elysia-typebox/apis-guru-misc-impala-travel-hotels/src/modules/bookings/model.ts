import { t, type UnwrapSchema } from 'elysia'
import { BookingSchema, PaginationSchema } from '../../components/schemas'

export const BookingsModel = {
  listBookingsQuery: t.Object({
    start: t.Optional(t.ObjectString({})),
    end: t.Optional(t.ObjectString({})),
    created: t.Optional(t.ObjectString({})),
    updated: t.Optional(t.ObjectString({})),
    size: t.Optional(t.Number({ format: 'int32', default: 100 })),
    offset: t.Optional(t.Number({ format: 'int32', default: 0 })),
    sortBy: t.Optional(
      t.String({ example: 'createdAt:desc,updatedAt:asc', default: 'createdAt:asc' }),
    ),
  }),
  listBookingsResponse200: t.Object({ data: t.Array(BookingSchema), pagination: PaginationSchema }),
  retrieveBookingParams: t.Object({ bookingId: t.String() }),
  updateBookingParams: t.Object({ bookingId: t.String() }),
  cancelBookingParams: t.Object({ bookingId: t.String() }),
  updateBookingContactParams: t.Object({ bookingId: t.String() }),
} as const

export type BookingsModel = {
  [k in keyof typeof BookingsModel]: UnwrapSchema<(typeof BookingsModel)[k]>
}
