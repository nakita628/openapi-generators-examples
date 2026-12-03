import { Hono } from 'hono'
import { putUsersPasswordResetTokenJsonHandler } from '../routes'

export const usersHandler = new Hono().put(
  '/users/password-reset/:token.json',
  putUsersPasswordResetTokenJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
)
