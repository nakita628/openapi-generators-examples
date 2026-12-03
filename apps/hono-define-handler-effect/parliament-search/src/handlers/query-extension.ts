import { Hono } from 'hono'
import { getQueryExtensionHandler } from '../routes'

export const queryExtensionHandler = new Hono().get(
  '/query.:extension',
  getQueryExtensionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
