import { Hono } from 'hono'
import {
  getReceiptsHandler,
  putReceiptsHandler,
  getReceiptsReceiptIDHandler,
  postReceiptsReceiptIDHandler,
  getReceiptsReceiptIDAttachmentsHandler,
  getReceiptsReceiptIDAttachmentsAttachmentIDHandler,
  getReceiptsReceiptIDAttachmentsFileNameHandler,
  putReceiptsReceiptIDAttachmentsFileNameHandler,
  postReceiptsReceiptIDAttachmentsFileNameHandler,
  getReceiptsReceiptIDHistoryHandler,
  putReceiptsReceiptIDHistoryHandler,
} from '../routes'

export const receiptsHandler = new Hono()
  .get(
    '/Receipts',
    getReceiptsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Receipts',
    putReceiptsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Receipts/:ReceiptID',
    getReceiptsReceiptIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Receipts/:ReceiptID',
    postReceiptsReceiptIDHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Receipts/:ReceiptID/Attachments',
    getReceiptsReceiptIDAttachmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Receipts/:ReceiptID/Attachments/:AttachmentID',
    getReceiptsReceiptIDAttachmentsAttachmentIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Receipts/:ReceiptID/Attachments/:FileName',
    getReceiptsReceiptIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Receipts/:ReceiptID/Attachments/:FileName',
    putReceiptsReceiptIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Receipts/:ReceiptID/Attachments/:FileName',
    postReceiptsReceiptIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Receipts/:ReceiptID/History',
    getReceiptsReceiptIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Receipts/:ReceiptID/History',
    putReceiptsReceiptIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
