import { Hono } from 'hono'
import {
  getAccountsHandler,
  putAccountsHandler,
  getAccountsAccountIDHandler,
  postAccountsAccountIDHandler,
  deleteAccountsAccountIDHandler,
  getAccountsAccountIDAttachmentsHandler,
  getAccountsAccountIDAttachmentsAttachmentIDHandler,
  getAccountsAccountIDAttachmentsFileNameHandler,
  putAccountsAccountIDAttachmentsFileNameHandler,
  postAccountsAccountIDAttachmentsFileNameHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/Accounts',
    getAccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Accounts',
    putAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Accounts/:AccountID',
    getAccountsAccountIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Accounts/:AccountID',
    postAccountsAccountIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Accounts/:AccountID',
    deleteAccountsAccountIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Accounts/:AccountID/Attachments',
    getAccountsAccountIDAttachmentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Accounts/:AccountID/Attachments/:AttachmentID',
    getAccountsAccountIDAttachmentsAttachmentIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Accounts/:AccountID/Attachments/:FileName',
    getAccountsAccountIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Accounts/:AccountID/Attachments/:FileName',
    putAccountsAccountIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Accounts/:AccountID/Attachments/:FileName',
    postAccountsAccountIDAttachmentsFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
