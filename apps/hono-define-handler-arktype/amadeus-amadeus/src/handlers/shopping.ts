import { Hono } from 'hono'
import { getShoppingFlightOffersHandler, postShoppingFlightOffersHandler } from '../routes'

export const shoppingHandler = new Hono()
  .get(
    '/shopping/flight-offers',
    getShoppingFlightOffersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shopping/flight-offers',
    postShoppingFlightOffersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
