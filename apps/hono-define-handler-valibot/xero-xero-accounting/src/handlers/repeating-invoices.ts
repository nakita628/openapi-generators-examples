import { Hono } from 'hono'
import {
  getRepeatingInvoicesHandler,
  putRepeatingInvoicesHandler,
  postRepeatingInvoicesHandler,
  getRepeatingInvoicesRepeatingInvoiceIDHandler,
  postRepeatingInvoicesRepeatingInvoiceIDHandler,
  getRepeatingInvoicesRepeatingInvoiceIDAttachmentsHandler,
  getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDHandler,
  getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler,
  putRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler,
  postRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler,
  getRepeatingInvoicesRepeatingInvoiceIDHistoryHandler,
  putRepeatingInvoicesRepeatingInvoiceIDHistoryHandler,
} from '../routes'

export const repeatingInvoicesHandler = new Hono()
  .get(
    '/RepeatingInvoices',
    getRepeatingInvoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/RepeatingInvoices',
    putRepeatingInvoicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/RepeatingInvoices',
    postRepeatingInvoicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID',
    getRepeatingInvoicesRepeatingInvoiceIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/RepeatingInvoices/:RepeatingInvoiceID',
    postRepeatingInvoicesRepeatingInvoiceIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments',
    getRepeatingInvoicesRepeatingInvoiceIDAttachmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:AttachmentID',
    getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    putRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    postRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/History',
    getRepeatingInvoicesRepeatingInvoiceIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/RepeatingInvoices/:RepeatingInvoiceID/History',
    putRepeatingInvoicesRepeatingInvoiceIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
