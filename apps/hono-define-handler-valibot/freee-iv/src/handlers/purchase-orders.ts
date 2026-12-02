import { Hono } from 'hono'
import {
  getPurchaseOrdersHandler,
  postPurchaseOrdersHandler,
  getPurchaseOrdersTemplatesHandler,
  getPurchaseOrdersIdHandler,
  putPurchaseOrdersIdHandler,
  putPurchaseOrdersIdCancelHandler,
  putPurchaseOrdersIdUncancelHandler,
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
    '/purchase_orders/templates',
    getPurchaseOrdersTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/purchase_orders/:id',
    getPurchaseOrdersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/purchase_orders/:id',
    putPurchaseOrdersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/purchase_orders/:id/cancel',
    putPurchaseOrdersIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/purchase_orders/:id/uncancel',
    putPurchaseOrdersIdUncancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
