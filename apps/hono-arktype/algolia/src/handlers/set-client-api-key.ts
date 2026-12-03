import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const setClientApiKeyHandler = new Hono().get(
  '/setClientApiKey',
  sValidator('query', type({ apiKey: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
