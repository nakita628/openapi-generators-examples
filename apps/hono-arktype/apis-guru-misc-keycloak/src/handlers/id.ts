import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const idHandler = new Hono().get(
  '/:id/name',
  sValidator('param', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
