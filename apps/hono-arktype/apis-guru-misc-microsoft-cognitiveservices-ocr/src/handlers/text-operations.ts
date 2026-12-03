import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const textOperationsHandler = new Hono().get(
  '/textOperations/:operationId',
  sValidator('param', type({ operationId: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
