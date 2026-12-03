import { Hono } from 'hono'
import { postAttachmentsRedirectHandler } from '../routes'

export const attachmentsRedirectHandler = new Hono().post(
  '/attachments.redirect',
  postAttachmentsRedirectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
