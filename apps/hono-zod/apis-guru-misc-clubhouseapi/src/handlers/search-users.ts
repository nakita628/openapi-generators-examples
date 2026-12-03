import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchUsersHandler = new Hono().post(
  '/search_users',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
