import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const setClientApiKeyHandler = new Hono().get(
  '/setClientApiKey',
  sValidator('query', v.object({ apiKey: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
