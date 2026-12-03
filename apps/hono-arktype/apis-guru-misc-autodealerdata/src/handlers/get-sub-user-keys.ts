import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getSubUserKeysHandler = new Hono().get(
  '/getSubUserKeys',
  sValidator('query', type({ apiID: 'string', apiKey: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
