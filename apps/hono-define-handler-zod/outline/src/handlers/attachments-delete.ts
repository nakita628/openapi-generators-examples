import { Hono } from 'hono'
import { postAttachmentsDeleteHandler } from '../routes'

export const attachmentsDeleteHandler = new Hono().post(
  '/attachments.delete',
  postAttachmentsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
