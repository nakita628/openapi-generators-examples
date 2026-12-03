import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sendpasswordHandler = new Hono().post(
  '/sendpassword',
  sValidator('query', type({ email: 'string.email' })),
  (c) => { throw new Error('Not implemented') },
)
