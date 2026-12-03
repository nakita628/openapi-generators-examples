import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono().get(
  '/users/:user_id/',
  sValidator('param', z.object({ user_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
