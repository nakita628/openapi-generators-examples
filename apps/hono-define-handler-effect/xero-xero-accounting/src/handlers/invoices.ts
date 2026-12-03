import { Hono } from 'hono'
import {
  getInvoicesHandler,
  putInvoicesHandler,
  postInvoicesHandler,
  getInvoicesInvoiceIDHandler,
  postInvoicesInvoiceIDHandler,
  getInvoicesInvoiceIDPdfHandler,
  getInvoicesInvoiceIDAttachmentsHandler,
  getInvoicesInvoiceIDAttachmentsAttachmentIDHandler,
  getInvoicesInvoiceIDAttachmentsFileNameHandler,
  putInvoicesInvoiceIDAttachmentsFileNameHandler,
  postInvoicesInvoiceIDAttachmentsFileNameHandler,
  getInvoicesInvoiceIDOnlineInvoiceHandler,
  postInvoicesInvoiceIDEmailHandler,
  getInvoicesInvoiceIDHistoryHandler,
  putInvoicesInvoiceIDHistoryHandler,
} from '../routes'

export const invoicesHandler = new Hono()
  .get(
    '/Invoices',
    getInvoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Invoices',
    putInvoicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Invoices',
    postInvoicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Invoices/:InvoiceID',
    getInvoicesInvoiceIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Invoices/:InvoiceID',
    postInvoicesInvoiceIDHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Invoices/:InvoiceID/pdf',
    getInvoicesInvoiceIDPdfHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Invoices/:InvoiceID/Attachments',
    getInvoicesInvoiceIDAttachmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Invoices/:InvoiceID/Attachments/:AttachmentID',
    getInvoicesInvoiceIDAttachmentsAttachmentIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Invoices/:InvoiceID/Attachments/:FileName',
    getInvoicesInvoiceIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Invoices/:InvoiceID/Attachments/:FileName',
    putInvoicesInvoiceIDAttachmentsFileNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Invoices/:InvoiceID/Attachments/:FileName',
    postInvoicesInvoiceIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Invoices/:InvoiceID/OnlineInvoice',
    getInvoicesInvoiceIDOnlineInvoiceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Invoices/:InvoiceID/Email',
    postInvoicesInvoiceIDEmailHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Invoices/:InvoiceID/History',
    getInvoicesInvoiceIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Invoices/:InvoiceID/History',
    putInvoicesInvoiceIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
