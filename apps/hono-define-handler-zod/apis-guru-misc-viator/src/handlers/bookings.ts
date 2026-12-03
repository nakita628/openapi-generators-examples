import { Hono } from 'hono'
import {
  getBookingsCancelReasonsHandler,
  postBookingsBookingReferenceCancelHandler,
  getBookingsBookingReferenceCancelQuoteHandler,
} from '../routes'

export const bookingsHandler = new Hono()
  .get(
    '/bookings/cancel-reasons',
    getBookingsCancelReasonsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bookings/:booking-reference/cancel',
    postBookingsBookingReferenceCancelHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bookings/:booking-reference/cancel-quote',
    getBookingsBookingReferenceCancelQuoteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
