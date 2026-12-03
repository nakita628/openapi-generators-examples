import { Hono } from 'hono'
import { postApiKeysListHandler } from '../routes'

export const apiKeysListHandler = new Hono().post(
  '/apiKeys.list',
  postApiKeysListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
