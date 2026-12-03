import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const balanceHandler = new Hono().get(
  '/balance',
  sValidator('query', z.object({ api_key: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
