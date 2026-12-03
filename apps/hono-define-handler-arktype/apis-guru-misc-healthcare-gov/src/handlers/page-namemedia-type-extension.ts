import { Hono } from 'hono'
import { getPageNameMediaTypeExtensionHandler } from '../routes'

export const pageNamemediaTypeExtensionHandler = new Hono().get(
  '/:pageName:mediaTypeExtension',
  getPageNameMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
