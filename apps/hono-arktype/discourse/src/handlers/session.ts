import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sessionHandler = new Hono().post(
  '/session/forgot_password.json',
  sValidator('json', type({ login: 'string', '+': 'reject' })),
  (c) => { throw new Error('Not implemented') },
)
