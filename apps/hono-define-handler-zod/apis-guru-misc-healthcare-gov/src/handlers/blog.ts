import { Hono } from 'hono'
import { getBlogPageNameMediaTypeExtensionHandler } from '../routes'

export const blogHandler = new Hono().get(
  '/blog/:pageName:mediaTypeExtension',
  getBlogPageNameMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
