import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const swissHandler = new Hono().get(
  '/swiss/:id.trf',
  sValidator('param', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
