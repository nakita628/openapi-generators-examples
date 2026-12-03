import { Hono } from 'hono'
import {
  postEstimatesCreateSubscriptionForItemsHandler,
  postEstimatesPaymentSchedulesHandler,
  postEstimatesCreateInvoiceForItemsHandler,
  postEstimatesGiftSubscriptionForItemsHandler,
  postEstimatesUpdateSubscriptionForItemsHandler,
} from '../routes'

export const estimatesHandler = new Hono()
  .post(
    '/estimates/create_subscription_for_items',
    postEstimatesCreateSubscriptionForItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/estimates/payment_schedules',
    postEstimatesPaymentSchedulesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/estimates/create_invoice_for_items',
    postEstimatesCreateInvoiceForItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/estimates/gift_subscription_for_items',
    postEstimatesGiftSubscriptionForItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/estimates/update_subscription_for_items',
    postEstimatesUpdateSubscriptionForItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
