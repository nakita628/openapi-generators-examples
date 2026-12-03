import { Hono } from 'hono'
import {
  postBookingAvailabilityHandler,
  getBookingAvailabilityDatesHandler,
  postBookingAvailabilityTourgradesHandler,
  postBookingAvailabilityTourgradesPricingmatrixHandler,
  postBookingBookHandler,
  postBookingCalculatepriceHandler,
  getBookingHotelsHandler,
  getBookingMybookingsHandler,
  getBookingPastbookingHandler,
  postBookingPricingmatrixHandler,
  postBookingStatusHandler,
  postBookingStatusItemsHandler,
  getBookingVoucherHandler,
} from '../routes'

export const bookingHandler = new Hono()
  .post(
    '/booking/availability',
    postBookingAvailabilityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/booking/availability/dates',
    getBookingAvailabilityDatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/booking/availability/tourgrades',
    postBookingAvailabilityTourgradesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/booking/availability/tourgrades/pricingmatrix',
    postBookingAvailabilityTourgradesPricingmatrixHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/booking/book',
    postBookingBookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/booking/calculateprice',
    postBookingCalculatepriceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/booking/hotels',
    getBookingHotelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/booking/mybookings',
    getBookingMybookingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/booking/pastbooking',
    getBookingPastbookingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/booking/pricingmatrix',
    postBookingPricingmatrixHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/booking/status',
    postBookingStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/booking/status/items',
    postBookingStatusItemsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/booking/voucher',
    getBookingVoucherHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
