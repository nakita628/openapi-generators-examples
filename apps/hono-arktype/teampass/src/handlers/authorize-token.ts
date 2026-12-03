import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authorizeTokenHandler = new Hono().post(
  '/authorizeToken',
  sValidator('json', type({ login: 'string', token: type('string').and(/^[a-f0-9]{64}$/) })),
  sValidator('form', type({ login: 'string', token: type('string').and(/^[a-f0-9]{64}$/) })),
  (c) => { throw new Error('Not implemented') },
)
