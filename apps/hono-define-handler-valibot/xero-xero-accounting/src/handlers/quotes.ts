import { Hono } from 'hono'
import {
  getQuotesHandler,
  putQuotesHandler,
  postQuotesHandler,
  getQuotesQuoteIDHandler,
  postQuotesQuoteIDHandler,
  getQuotesQuoteIDHistoryHandler,
  putQuotesQuoteIDHistoryHandler,
  getQuotesQuoteIDPdfHandler,
  getQuotesQuoteIDAttachmentsHandler,
  getQuotesQuoteIDAttachmentsAttachmentIDHandler,
  getQuotesQuoteIDAttachmentsFileNameHandler,
  putQuotesQuoteIDAttachmentsFileNameHandler,
  postQuotesQuoteIDAttachmentsFileNameHandler,
} from '../routes'

export const quotesHandler = new Hono()
  .get(
    '/Quotes',
    getQuotesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Quotes',
    putQuotesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Quotes',
    postQuotesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Quotes/:QuoteID',
    getQuotesQuoteIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Quotes/:QuoteID',
    postQuotesQuoteIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Quotes/:QuoteID/History',
    getQuotesQuoteIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Quotes/:QuoteID/History',
    putQuotesQuoteIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Quotes/:QuoteID/pdf',
    getQuotesQuoteIDPdfHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Quotes/:QuoteID/Attachments',
    getQuotesQuoteIDAttachmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Quotes/:QuoteID/Attachments/:AttachmentID',
    getQuotesQuoteIDAttachmentsAttachmentIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Quotes/:QuoteID/Attachments/:FileName',
    getQuotesQuoteIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Quotes/:QuoteID/Attachments/:FileName',
    putQuotesQuoteIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Quotes/:QuoteID/Attachments/:FileName',
    postQuotesQuoteIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
