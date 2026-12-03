import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const typesHandler = new Hono().get(
  '/types/:id',
  sValidator('param', type({ id: 'string' })),
  sValidator('query', type({ key: 'string', token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
