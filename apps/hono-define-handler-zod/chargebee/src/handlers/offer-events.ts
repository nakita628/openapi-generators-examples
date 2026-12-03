import { Hono } from 'hono'
import { postOfferEventsHandler } from '../routes'

export const offerEventsHandler = new Hono().post(
  '/offer_events',
  postOfferEventsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
