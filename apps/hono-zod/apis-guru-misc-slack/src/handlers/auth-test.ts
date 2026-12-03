import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authTestHandler = new Hono().get(
  '/auth.test',
  sValidator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
