import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const changepasswordHandler = new Hono().post(
  '/changepassword',
  sValidator('query', type({ forgotten_password_token: 'string', password: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
