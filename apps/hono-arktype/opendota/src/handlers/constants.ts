import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const constantsHandler = new Hono().get(
  '/constants/:resource',
  sValidator('param', type({ resource: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
