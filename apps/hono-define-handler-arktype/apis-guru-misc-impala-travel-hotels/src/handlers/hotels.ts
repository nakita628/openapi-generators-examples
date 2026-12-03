import { Hono } from 'hono'
import {
  getHotelsHandler,
  getHotelsHotelIdHandler,
  getHotelsHotelIdRatePlansHandler,
  getHotelsHotelIdRatePlansRatePlanIdHandler,
} from '../routes'

export const hotelsHandler = new Hono()
  .get(
    '/hotels',
    getHotelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hotels/:hotelId',
    getHotelsHotelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hotels/:hotelId/rate-plans',
    getHotelsHotelIdRatePlansHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hotels/:hotelId/rate-plans/:ratePlanId',
    getHotelsHotelIdRatePlansRatePlanIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
