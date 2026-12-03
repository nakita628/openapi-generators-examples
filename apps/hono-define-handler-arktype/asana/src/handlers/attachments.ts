import { Hono } from 'hono'
import {
  getAttachmentsAttachmentGidHandler,
  deleteAttachmentsAttachmentGidHandler,
  getAttachmentsHandler,
  postAttachmentsHandler,
} from '../routes'

export const attachmentsHandler = new Hono()
  .get(
    '/attachments/:attachment_gid',
    getAttachmentsAttachmentGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/attachments/:attachment_gid',
    deleteAttachmentsAttachmentGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/attachments',
    getAttachmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/attachments',
    postAttachmentsHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
