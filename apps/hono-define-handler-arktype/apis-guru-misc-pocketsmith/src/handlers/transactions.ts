import { Hono } from 'hono'
import {
  getTransactionsIdHandler,
  putTransactionsIdHandler,
  deleteTransactionsIdHandler,
  getTransactionsIdAttachmentsHandler,
  postTransactionsIdAttachmentsHandler,
  deleteTransactionsTransactionIdAttachmentsAttachmentIdHandler,
} from '../routes'

export const transactionsHandler = new Hono()
  .get(
    '/transactions/:id',
    getTransactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/transactions/:id',
    putTransactionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/transactions/:id',
    deleteTransactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/:id/attachments',
    getTransactionsIdAttachmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/:id/attachments',
    postTransactionsIdAttachmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/transactions/:transaction_id/attachments/:attachment_id',
    deleteTransactionsTransactionIdAttachmentsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
