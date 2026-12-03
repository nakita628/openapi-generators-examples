import { Hono } from 'hono'
import { postSyncHandler } from '../routes'

export const syncHandler = new Hono().post(
  '/sync',
  postSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
