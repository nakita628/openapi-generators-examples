import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getSubUserKeysHandler = new Hono().get(
  '/getSubUserKeys',
  sValidator('query', z.object({ apiID: z.string(), apiKey: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
