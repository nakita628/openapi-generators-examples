import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getemailinfoHandler = new Hono().get(
  '/getemailinfo',
  sValidator('query', z.object({ license: z.string(), email: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
