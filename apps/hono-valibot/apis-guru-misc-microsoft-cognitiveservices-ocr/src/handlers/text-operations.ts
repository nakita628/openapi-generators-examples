import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const textOperationsHandler = new Hono().get(
  '/textOperations/:operationId',
  sValidator('param', v.object({ operationId: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
