import { Hono } from 'hono'
import {
  postOfferFulfillmentsHandler,
  getOfferFulfillmentsOfferFulfillmentIdHandler,
  postOfferFulfillmentsOfferFulfillmentIdHandler,
} from '../routes'

export const offerFulfillmentsHandler = new Hono()
  .post(
    '/offer_fulfillments',
    postOfferFulfillmentsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offer_fulfillments/:offer-fulfillment-id',
    getOfferFulfillmentsOfferFulfillmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/offer_fulfillments/:offer-fulfillment-id',
    postOfferFulfillmentsOfferFulfillmentIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
