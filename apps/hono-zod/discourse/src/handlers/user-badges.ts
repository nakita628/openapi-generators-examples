import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userBadgesHandler = new Hono().get(
  '/user-badges/:username.json',
  sValidator('param', z.object({ username: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
