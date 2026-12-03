import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const atomicHandler = new Hono().get(
  '/atomic',
  sValidator('query', z.object({ fen: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
