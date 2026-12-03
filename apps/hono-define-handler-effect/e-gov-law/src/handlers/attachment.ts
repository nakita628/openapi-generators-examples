import { Hono } from 'hono'
import { getAttachmentLawRevisionIdHandler } from '../routes'

export const attachmentHandler = new Hono().get(
  '/attachment/:law_revision_id',
  getAttachmentLawRevisionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
