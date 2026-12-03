import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const badgeHandler = new Hono().get(
  '/badge',
  sValidator('query', z.object({ url: z.url() })),
  (c) => { throw new Error('Not implemented') },
)
