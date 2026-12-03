import { Hono } from 'hono'
import { postKeysKeyNameRequestTokenHandler } from '../routes'

export const keysHandler = new Hono().post(
  '/keys/:keyName/requestToken',
  postKeysKeyNameRequestTokenHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
)
