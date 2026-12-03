import { Hono } from 'hono'
import { getUsersLookupByEmailHandler } from '../routes'

export const usersLookupByEmailHandler = new Hono().get(
  '/users.lookupByEmail',
  getUsersLookupByEmailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
