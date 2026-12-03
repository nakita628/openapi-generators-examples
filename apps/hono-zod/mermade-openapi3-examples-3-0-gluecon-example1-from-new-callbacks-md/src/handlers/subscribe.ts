import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const subscribeHandler = new Hono().post(
  '/subscribe',
  sValidator('json', z.object({ url: z.url().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
