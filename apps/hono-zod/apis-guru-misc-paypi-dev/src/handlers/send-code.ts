import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sendCodeHandler = new Hono().post(
  '/sendCode',
  sValidator('json', z.object({ email: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
