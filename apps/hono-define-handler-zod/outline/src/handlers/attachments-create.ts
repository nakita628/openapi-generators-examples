import { Hono } from 'hono'
import { postAttachmentsCreateHandler } from '../routes'

export const attachmentsCreateHandler = new Hono().post(
  '/attachments.create',
  postAttachmentsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
