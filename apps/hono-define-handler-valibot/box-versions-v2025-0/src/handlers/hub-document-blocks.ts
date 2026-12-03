import { Hono } from 'hono'
import { getHubDocumentBlocksHandler } from '../routes'

export const hubDocumentBlocksHandler = new Hono().get(
  '/hub_document_blocks',
  getHubDocumentBlocksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
