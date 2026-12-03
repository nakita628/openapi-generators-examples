import { Hono } from 'hono'
import { getUserBadgesUsernameJsonHandler } from '../routes'

export const userBadgesHandler = new Hono().get(
  '/user-badges/:username.json',
  getUserBadgesUsernameJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
