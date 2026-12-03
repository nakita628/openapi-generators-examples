import { Hono } from 'hono'
import {
  getPurchaseOrdersHandler,
  postPurchaseOrdersHandler,
  getPurchaseOrdersIdHandler,
  patchPurchaseOrdersIdHandler,
  postPurchaseOrdersIdCancellationHandler,
} from '../routes'

export const purchaseOrdersHandler = new Hono()
  .get(
    '/purchase_orders',
    getPurchaseOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/purchase_orders',
    postPurchaseOrdersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/purchase_orders/:id',
    getPurchaseOrdersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/purchase_orders/:id',
    patchPurchaseOrdersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/purchase_orders/:id/cancellation',
    postPurchaseOrdersIdCancellationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
