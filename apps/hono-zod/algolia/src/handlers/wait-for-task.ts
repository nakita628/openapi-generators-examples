import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const waitForTaskHandler = new Hono().get(
  '/waitForTask',
  sValidator(
    'query',
    z.object({ indexName: z.string(), taskID: z.coerce.bigint().pipe(z.int64()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
