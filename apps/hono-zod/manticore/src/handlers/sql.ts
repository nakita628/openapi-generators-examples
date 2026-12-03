import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sqlHandler = new Hono().post(
  '/sql',
  sValidator('query', z.object({ raw_response: z.stringbool().default(true).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
