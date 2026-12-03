import { Hono } from 'hono'
import { postAttachmentsListHandler } from '../routes'

export const attachmentsListHandler = new Hono().post(
  '/attachments.list',
  postAttachmentsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
