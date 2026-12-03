import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const binHandler = new Hono().get(
  '/:bin',
  sValidator('param', z.object({ bin: z.string() })),
  sValidator('query', z.object({ api_key: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
