import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tagHandler = new Hono().get(
  '/tag/:name.json',
  sValidator('param', z.object({ name: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
