import { Hono } from 'hono'
import { postMarkStreamAsReadHandler } from '../routes'

export const markStreamAsReadHandler = new Hono().post(
  '/mark_stream_as_read',
  postMarkStreamAsReadHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
