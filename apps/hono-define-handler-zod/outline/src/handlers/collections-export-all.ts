import { Hono } from 'hono'
import { postCollectionsExportAllHandler } from '../routes'

export const collectionsExportAllHandler = new Hono().post(
  '/collections.export_all',
  postCollectionsExportAllHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
