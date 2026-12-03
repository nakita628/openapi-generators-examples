import { Hono } from 'hono'
import { postCollectionsImportHandler } from '../routes'

export const collectionsImportHandler = new Hono().post(
  '/collections.import',
  postCollectionsImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
