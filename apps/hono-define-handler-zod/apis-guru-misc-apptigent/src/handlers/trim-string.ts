import { Hono } from 'hono'
import { postTrimStringHandler } from '../routes'

export const trimStringHandler = new Hono().post(
  '/TrimString',
  postTrimStringHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
