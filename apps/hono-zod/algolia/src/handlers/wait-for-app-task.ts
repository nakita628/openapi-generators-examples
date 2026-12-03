import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const waitForAppTaskHandler = new Hono().get(
  '/waitForAppTask',
  sValidator('query', z.object({ taskID: z.coerce.bigint().pipe(z.int64()) })),
  (c) => { throw new Error('Not implemented') },
)
