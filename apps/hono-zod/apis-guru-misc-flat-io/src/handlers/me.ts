import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const meHandler = new Hono().get(
  '/me',
  sValidator('query', z.object({ onlyId: z.stringbool().default(false).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
