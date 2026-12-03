import { Hono } from 'hono'
import {
  getPurchaseOrdersHandler,
  putPurchaseOrdersHandler,
  postPurchaseOrdersHandler,
  getPurchaseOrdersPurchaseOrderIDPdfHandler,
  getPurchaseOrdersPurchaseOrderIDHandler,
  postPurchaseOrdersPurchaseOrderIDHandler,
  getPurchaseOrdersPurchaseOrderNumberHandler,
  getPurchaseOrdersPurchaseOrderIDHistoryHandler,
  putPurchaseOrdersPurchaseOrderIDHistoryHandler,
  getPurchaseOrdersPurchaseOrderIDAttachmentsHandler,
  getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDHandler,
  getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler,
  putPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler,
  postPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler,
} from '../routes'

export const purchaseOrdersHandler = new Hono()
  .get(
    '/PurchaseOrders',
    getPurchaseOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/PurchaseOrders',
    putPurchaseOrdersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/PurchaseOrders',
    postPurchaseOrdersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID/pdf',
    getPurchaseOrdersPurchaseOrderIDPdfHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID',
    getPurchaseOrdersPurchaseOrderIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/PurchaseOrders/:PurchaseOrderID',
    postPurchaseOrdersPurchaseOrderIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderNumber',
    getPurchaseOrdersPurchaseOrderNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID/History',
    getPurchaseOrdersPurchaseOrderIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/PurchaseOrders/:PurchaseOrderID/History',
    putPurchaseOrdersPurchaseOrderIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID/Attachments',
    getPurchaseOrdersPurchaseOrderIDAttachmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID/Attachments/:AttachmentID',
    getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID/Attachments/:FileName',
    getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/PurchaseOrders/:PurchaseOrderID/Attachments/:FileName',
    putPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/PurchaseOrders/:PurchaseOrderID/Attachments/:FileName',
    postPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
