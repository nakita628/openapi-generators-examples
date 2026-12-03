import { Hono } from 'hono'
import { postOriginKeysHandler } from '../routes'

export const originKeysHandler = new Hono().post(
  '/originKeys',
  postOriginKeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
