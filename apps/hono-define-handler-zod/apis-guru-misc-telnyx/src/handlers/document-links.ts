import { Hono } from 'hono'
import { getDocumentLinksHandler } from '../routes'

export const documentLinksHandler = new Hono().get(
  '/document_links',
  getDocumentLinksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
