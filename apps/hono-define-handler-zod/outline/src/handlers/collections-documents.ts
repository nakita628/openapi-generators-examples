import { Hono } from 'hono'
import { postCollectionsDocumentsHandler } from '../routes'

export const collectionsDocumentsHandler = new Hono().post(
  '/collections.documents',
  postCollectionsDocumentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
