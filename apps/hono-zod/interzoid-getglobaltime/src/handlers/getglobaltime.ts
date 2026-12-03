import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getglobaltimeHandler = new Hono().get(
  '/getglobaltime',
  sValidator('query', z.object({ license: z.string(), locale: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
