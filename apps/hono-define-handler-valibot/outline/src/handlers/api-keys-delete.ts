import { Hono } from 'hono'
import { postApiKeysDeleteHandler } from '../routes'

export const apiKeysDeleteHandler = new Hono().post(
  '/apiKeys.delete',
  postApiKeysDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
