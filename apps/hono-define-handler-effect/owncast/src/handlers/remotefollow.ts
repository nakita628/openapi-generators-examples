import { Hono } from 'hono'
import { postRemotefollowHandler } from '../routes'

export const remotefollowHandler = new Hono().post(
  '/remotefollow',
  postRemotefollowHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
