import { Hono } from 'hono'
import { postPurgeHandler } from '../routes'

export const purgeHandler = new Hono().post(
  '/purge',
  postPurgeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
