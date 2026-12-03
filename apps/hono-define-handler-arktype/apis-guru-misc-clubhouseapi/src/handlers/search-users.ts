import { Hono } from 'hono'
import { postSearchUsersHandler } from '../routes'

export const searchUsersHandler = new Hono().post(
  '/search_users',
  postSearchUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
