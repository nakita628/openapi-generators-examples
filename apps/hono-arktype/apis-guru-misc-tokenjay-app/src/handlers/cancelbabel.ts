import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cancelbabelHandler = new Hono().get(
  '/cancelbabel/:boxId',
  sValidator('param', type({ boxId: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
