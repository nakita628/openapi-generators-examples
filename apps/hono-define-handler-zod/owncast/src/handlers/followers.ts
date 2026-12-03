import { Hono } from 'hono'
import { getFollowersHandler } from '../routes'

export const followersHandler = new Hono().get(
  '/followers',
  getFollowersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
