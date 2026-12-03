import { Hono } from 'hono'
import { postApiKeysCreateHandler } from '../routes'

export const apiKeysCreateHandler = new Hono().post(
  '/apiKeys.create',
  postApiKeysCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
