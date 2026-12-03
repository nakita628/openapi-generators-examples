import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sendCodeHandler = new Hono().post(
  '/sendCode',
  sValidator('json', type({ 'email?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
