import { Hono } from 'hono'
import {
  postInAppSubscriptionsInAppSubscriptionAppIdRetrieveHandler,
  postInAppSubscriptionsInAppSubscriptionAppIdImportReceiptHandler,
  postInAppSubscriptionsInAppSubscriptionAppIdImportSubscriptionHandler,
  postInAppSubscriptionsInAppSubscriptionAppIdProcessPurchaseCommandHandler,
} from '../routes'

export const inAppSubscriptionsHandler = new Hono()
  .post(
    '/in_app_subscriptions/:in-app-subscription-app-id/retrieve',
    postInAppSubscriptionsInAppSubscriptionAppIdRetrieveHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/in_app_subscriptions/:in-app-subscription-app-id/import_receipt',
    postInAppSubscriptionsInAppSubscriptionAppIdImportReceiptHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/in_app_subscriptions/:in-app-subscription-app-id/import_subscription',
    postInAppSubscriptionsInAppSubscriptionAppIdImportSubscriptionHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/in_app_subscriptions/:in-app-subscription-app-id/process_purchase_command',
    postInAppSubscriptionsInAppSubscriptionAppIdProcessPurchaseCommandHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
