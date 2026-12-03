import { Hono } from 'hono'
import { postFollowHandler } from '../routes'

export const followHandler = new Hono().post(
  '/follow',
  postFollowHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
