import { Hono } from 'hono'
import { getUsersIdentityHandler } from '../routes'

export const usersIdentityHandler = new Hono().get(
  '/users.identity',
  getUsersIdentityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
