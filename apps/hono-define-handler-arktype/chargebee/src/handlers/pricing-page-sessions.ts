import { Hono } from 'hono'
import {
  postPricingPageSessionsCreateForExistingSubscriptionHandler,
  postPricingPageSessionsCreateForNewSubscriptionHandler,
} from '../routes'

export const pricingPageSessionsHandler = new Hono()
  .post(
    '/pricing_page_sessions/create_for_existing_subscription',
    postPricingPageSessionsCreateForExistingSubscriptionHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pricing_page_sessions/create_for_new_subscription',
    postPricingPageSessionsCreateForNewSubscriptionHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
