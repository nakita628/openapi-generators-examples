import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const publicKeyHandler = new Hono().get(
  '/publicKey',
  sValidator('query', type({ 'purpose?': 'string', 'format?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
