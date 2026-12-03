import { Hono } from 'hono'
import { postSyncResourceTypeResourceHandler } from '../routes'

export const syncHandler = new Hono().post(
  '/sync/:resourceType/:resource',
  postSyncResourceTypeResourceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
