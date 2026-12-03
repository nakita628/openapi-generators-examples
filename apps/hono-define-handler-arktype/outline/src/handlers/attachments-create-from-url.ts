import { Hono } from 'hono'
import { postAttachmentsCreateFromUrlHandler } from '../routes'

export const attachmentsCreateFromUrlHandler = new Hono().post(
  '/attachments.createFromUrl',
  postAttachmentsCreateFromUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
