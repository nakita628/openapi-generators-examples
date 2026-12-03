import { Hono } from 'hono'
import {
  getOrdersHandler,
  postOrdersHandler,
  postOrdersImportOrderHandler,
  postOrdersOrderIdAssignOrderNumberHandler,
  postOrdersOrderIdResendHandler,
  postOrdersOrderIdReopenHandler,
  postOrdersOrderIdCancelHandler,
  getOrdersOrderIdHandler,
  postOrdersOrderIdHandler,
  postOrdersOrderIdDeleteHandler,
  postOrdersOrderIdCreateRefundableCreditNoteHandler,
} from '../routes'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    getOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders',
    postOrdersHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/import_order',
    postOrdersImportOrderHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/:order-id/assign_order_number',
    postOrdersOrderIdAssignOrderNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/:order-id/resend',
    postOrdersOrderIdResendHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/:order-id/reopen',
    postOrdersOrderIdReopenHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/:order-id/cancel',
    postOrdersOrderIdCancelHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orders/:order-id',
    getOrdersOrderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/:order-id',
    postOrdersOrderIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/:order-id/delete',
    postOrdersOrderIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/:order-id/create_refundable_credit_note',
    postOrdersOrderIdCreateRefundableCreditNoteHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
