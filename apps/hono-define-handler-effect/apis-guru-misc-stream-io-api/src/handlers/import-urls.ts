import { Hono } from 'hono'
import { postImportUrlsHandler } from '../routes'

export const importUrlsHandler = new Hono().post(
  '/import_urls',
  postImportUrlsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
