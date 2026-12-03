import { Hono } from 'hono'
import { postClientLogDocumentHandler } from '../routes'

export const clientLogHandler = new Hono().post(
  '/ClientLog/Document',
  postClientLogDocumentHandler(async (c) => { throw new Error('Not implemented') }),
)
