import { Hono } from 'hono'
import { postCollectionsExportHandler } from '../routes'

export const collectionsExportHandler = new Hono().post(
  '/collections.export',
  postCollectionsExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
