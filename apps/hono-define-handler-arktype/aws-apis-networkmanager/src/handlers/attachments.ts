import { Hono } from 'hono'
import {
  postAttachmentsAttachmentIdAcceptHandler,
  deleteAttachmentsAttachmentIdHandler,
  getAttachmentsHandler,
  postAttachmentsAttachmentIdRejectHandler,
} from '../routes'

export const attachmentsHandler = new Hono()
  .post(
    '/attachments/:attachmentId/accept',
    postAttachmentsAttachmentIdAcceptHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/attachments/:attachmentId',
    deleteAttachmentsAttachmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/attachments',
    getAttachmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/attachments/:attachmentId/reject',
    postAttachmentsAttachmentIdRejectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
