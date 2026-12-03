import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const checkCodeHandler = new Hono().post(
  '/checkCode',
  sValidator('json', type({ 'code?': 'string', 'email?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
