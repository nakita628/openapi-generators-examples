import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const callsInfoHandler = new Hono().get(
  '/calls.info',
  sValidator('query', type({ id: 'string' })),
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
