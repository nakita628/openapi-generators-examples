import { Hono } from 'hono'
import { getAttachmentsHandler, deleteAttachmentsAttachmentIdHandler } from '../routes'

export const attachmentsHandler = new Hono()
  .get(
    '/attachments',
    getAttachmentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/attachments/:attachment_id',
    deleteAttachmentsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
