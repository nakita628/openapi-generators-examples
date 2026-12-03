import { Hono } from 'hono'
import {
  getApiCheckoutPvtConfigurationWindowToChangeSellerHandler,
  postApiCheckoutPvtConfigurationWindowToChangeSellerHandler,
  getApiOmsPvtAdminReportsCompletedHandler,
  getApiOmsPvtAdminReportsInprogressHandler,
  getApiOmsPvtFeedOrdersStatusHandler,
  getApiOmsPvtOrdersHandler,
  getApiOmsPvtOrdersOrderIdHandler,
  postApiOmsPvtOrdersOrderIdCancelHandler,
  postApiOmsPvtOrdersOrderIdChangesHandler,
  getApiOmsPvtOrdersOrderIdConversationMessageHandler,
  postApiOmsPvtOrdersOrderIdInteractionsHandler,
  postApiOmsPvtOrdersOrderIdInvoiceHandler,
  patchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberHandler,
  putApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTrackingHandler,
  getApiOmsPvtOrdersOrderIdPaymentTransactionHandler,
  postApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotificationHandler,
  postApiOmsPvtOrdersOrderIdStartHandlingHandler,
  getApiOmsUserOrdersHandler,
  getApiOmsUserOrdersOrderIdHandler,
  postApiOrdersExpressionsJsonataHandler,
  getApiOrdersFeedHandler,
  postApiOrdersFeedHandler,
  getApiOrdersFeedConfigHandler,
  postApiOrdersFeedConfigHandler,
  deleteApiOrdersFeedConfigHandler,
  getApiOrdersHookConfigHandler,
  postApiOrdersHookConfigHandler,
  deleteApiOrdersHookConfigHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    getApiCheckoutPvtConfigurationWindowToChangeSellerHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    postApiCheckoutPvtConfigurationWindowToChangeSellerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/oms/pvt/admin/reports/completed',
    getApiOmsPvtAdminReportsCompletedHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/oms/pvt/admin/reports/inprogress',
    getApiOmsPvtAdminReportsInprogressHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/oms/pvt/feed/orders/status',
    getApiOmsPvtFeedOrdersStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/oms/pvt/orders',
    getApiOmsPvtOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/oms/pvt/orders/:orderId',
    getApiOmsPvtOrdersOrderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/oms/pvt/orders/:orderId/cancel',
    postApiOmsPvtOrdersOrderIdCancelHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/oms/pvt/orders/:orderId/changes',
    postApiOmsPvtOrdersOrderIdChangesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/oms/pvt/orders/:orderId/conversation-message',
    getApiOmsPvtOrdersOrderIdConversationMessageHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/oms/pvt/orders/:orderId/interactions',
    postApiOmsPvtOrdersOrderIdInteractionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/oms/pvt/orders/:orderId/invoice',
    postApiOmsPvtOrdersOrderIdInvoiceHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/oms/pvt/orders/:orderId/invoice/:invoiceNumber',
    patchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/oms/pvt/orders/:orderId/invoice/:invoiceNumber/tracking',
    putApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTrackingHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/oms/pvt/orders/:orderId/payment-transaction',
    getApiOmsPvtOrdersOrderIdPaymentTransactionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/oms/pvt/orders/:orderId/payments/:paymentId/payment-notification',
    postApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotificationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/oms/pvt/orders/:orderId/start-handling',
    postApiOmsPvtOrdersOrderIdStartHandlingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/oms/user/orders',
    getApiOmsUserOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/oms/user/orders/:orderId',
    getApiOmsUserOrdersOrderIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders/expressions/jsonata',
    postApiOrdersExpressionsJsonataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/orders/feed',
    getApiOrdersFeedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders/feed',
    postApiOrdersFeedHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/orders/feed/config',
    getApiOrdersFeedConfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders/feed/config',
    postApiOrdersFeedConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/orders/feed/config',
    deleteApiOrdersFeedConfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/orders/hook/config',
    getApiOrdersHookConfigHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders/hook/config',
    postApiOrdersHookConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/orders/hook/config',
    deleteApiOrdersHookConfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
