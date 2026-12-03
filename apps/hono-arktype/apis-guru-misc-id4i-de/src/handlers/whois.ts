import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const whoisHandler = new Hono().get(
  '/whois/:id4n',
  sValidator('param', type({ id4n: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
