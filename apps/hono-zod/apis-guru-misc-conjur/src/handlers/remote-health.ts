import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const remoteHealthHandler = new Hono().get(
  '/remote_health/:remote',
  sValidator('param', z.object({ remote: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
