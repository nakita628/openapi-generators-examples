import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authorizeHandler = new Hono().post(
  '/authorize',
  sValidator('json', type({ login: 'string', password: 'string', apikey: 'string' })),
  sValidator('form', type({ login: 'string', password: 'string', apikey: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
