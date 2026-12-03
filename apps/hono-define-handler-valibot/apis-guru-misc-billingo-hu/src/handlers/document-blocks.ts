import { Hono } from 'hono'
import { getDocumentBlocksHandler } from '../routes'

export const documentBlocksHandler = new Hono().get(
  '/document-blocks',
  getDocumentBlocksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
