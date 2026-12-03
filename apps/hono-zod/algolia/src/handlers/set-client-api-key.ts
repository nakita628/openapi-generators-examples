import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const setClientApiKeyHandler = new Hono().get(
  '/setClientApiKey',
  sValidator('query', z.object({ apiKey: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
