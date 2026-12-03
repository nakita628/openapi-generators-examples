import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const textOperationsHandler = new Hono().get(
  '/textOperations/:operationId',
  sValidator('param', z.object({ operationId: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
