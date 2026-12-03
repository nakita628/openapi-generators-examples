import { Hono } from 'hono'
import { getUsersUsernameInterestsFollowHandler } from '../routes'

export const usersHandler = new Hono().get(
  '/users/:username/interests/follow',
  getUsersUsernameInterestsFollowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
