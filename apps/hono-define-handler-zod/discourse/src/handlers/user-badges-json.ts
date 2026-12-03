import { Hono } from 'hono'
import { postUserBadgesJsonHandler } from '../routes'

export const userBadgesJsonHandler = new Hono().post(
  '/user_badges.json',
  postUserBadgesJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
