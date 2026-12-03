import { Hono } from 'hono'
import { postConnectAttachmentsHandler, getConnectAttachmentsAttachmentIdHandler } from '../routes'

export const connectAttachmentsHandler = new Hono()
  .post(
    '/connect-attachments',
    postConnectAttachmentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connect-attachments/:attachmentId',
    getConnectAttachmentsAttachmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
