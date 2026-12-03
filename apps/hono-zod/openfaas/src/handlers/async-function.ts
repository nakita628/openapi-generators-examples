import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const asyncFunctionHandler = new Hono()
  .post(
    '/async-function/:functionName',
    sValidator('param', z.object({ functionName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/async-function/:functionName.:namespace',
    sValidator('param', z.object({ functionName: z.string(), namespace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
