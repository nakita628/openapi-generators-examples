import { Hono } from 'hono'
import { postGetFollowingHandler } from '../routes'

export const getFollowingHandler = new Hono().post(
  '/get_following',
  postGetFollowingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
