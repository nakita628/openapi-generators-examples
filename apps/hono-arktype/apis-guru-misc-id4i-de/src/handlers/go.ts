import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const goHandler = new Hono().get(
  '/go/:guid',
  sValidator('param', type({ guid: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
