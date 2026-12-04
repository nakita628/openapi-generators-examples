import { Hono } from 'hono'
import {
  postApiOrdersExtendsearchOrdersHandler,
  getApiOrdersPvtDocumentOrderIdHandler,
  postApiOrdersPvtDocumentOrderIdActionsStartHandlingHandler,
  postApiOrdersPvtDocumentOrderIdCancelHandler,
  postApiOrdersPvtDocumentOrderIdInvoicesHandler,
  postApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPaymentHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/orders/extendsearch/orders',
    postApiOrdersExtendsearchOrdersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/orders/pvt/document/:orderId',
    getApiOrdersPvtDocumentOrderIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders/pvt/document/:orderId/actions/start-handling',
    postApiOrdersPvtDocumentOrderIdActionsStartHandlingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders/pvt/document/:orderId/cancel',
    postApiOrdersPvtDocumentOrderIdCancelHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders/pvt/document/:orderId/invoices',
    postApiOrdersPvtDocumentOrderIdInvoicesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/orders/pvt/document/:orderId/payment/:paymentId/notify-payment',
    postApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPaymentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
