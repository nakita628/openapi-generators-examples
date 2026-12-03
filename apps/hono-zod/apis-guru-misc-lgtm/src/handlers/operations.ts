import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const operationsHandler = new Hono().get(
  '/operations/:operation-id',
  sValidator('param', z.object({ 'operation-id': z.coerce.bigint().pipe(z.int64()) })),
  (c) => { throw new Error('Not implemented') },
)
