import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const operationHandler = new Hono().get(
  '/operation/:id',
  sValidator('param', type({ id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
