import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const codeHandler = new Hono().get(
  '/code/:code',
  sValidator('param', z.object({ code: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
