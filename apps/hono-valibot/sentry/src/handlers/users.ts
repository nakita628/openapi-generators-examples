import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono().get(
  '/users/:user_id/',
  sValidator('param', v.object({ user_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
