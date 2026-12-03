import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const searchUsersHandler = new Hono().post(
  '/search_users',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
