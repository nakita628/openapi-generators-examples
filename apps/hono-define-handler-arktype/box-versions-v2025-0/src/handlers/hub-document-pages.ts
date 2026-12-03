import { Hono } from 'hono'
import { getHubDocumentPagesHandler } from '../routes'

export const hubDocumentPagesHandler = new Hono().get(
  '/hub_document_pages',
  getHubDocumentPagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
