import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const loginHandler = new Hono().post(
  '/login',
  sValidator('query', z.object({ callback: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
