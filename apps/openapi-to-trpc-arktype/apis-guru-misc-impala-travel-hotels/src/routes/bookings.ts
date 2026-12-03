import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BookingRequestSchema,
  BookingSchema,
  PaginationSchema,
  PersonInfoSchema,
  UpdateBookingRequestSchema,
  UpdateBookingVersionAtTimestampSchema,
} from '../components'

const t = initTRPC.create()

export const bookingsRouter = t.router({
  getBookings: t.procedure
    .input(
      type({
        'start?': type({}),
        'end?': type({}),
        'created?': type({}),
        'updated?': type({}),
        'size?': 'number',
        'offset?': 'number',
        'sortBy?': 'string',
      }),
    )
    .output(type({ data: type(BookingSchema).array(), pagination: PaginationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookings: t.procedure
    .input(BookingRequestSchema)
    .output(BookingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookingsBookingId: t.procedure
    .input(type({ bookingId: 'string' }))
    .output(BookingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookingsBookingId: t.procedure
    .input(type({ bookingId: 'string', body: UpdateBookingRequestSchema }))
    .output(BookingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookingsBookingId: t.procedure
    .input(type({ bookingId: 'string' }))
    .output(BookingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookingsBookingIdBookingContact: t.procedure
    .input(
      type({
        bookingId: 'string',
        bookingContact: PersonInfoSchema,
        updateBookingVersionAtTimestamp: UpdateBookingVersionAtTimestampSchema,
      }),
    )
    .output(BookingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
