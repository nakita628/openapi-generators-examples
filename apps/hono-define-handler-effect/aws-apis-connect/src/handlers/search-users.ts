import { Hono } from 'hono'
import { postSearchUsersHandler } from '../routes'

export const searchUsersHandler = new Hono().post(
  '/search-users',
  postSearchUsersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
