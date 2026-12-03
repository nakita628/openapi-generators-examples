import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rootHandler = new Hono().get(
  '/',
  sValidator('param', z.object({ path: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
