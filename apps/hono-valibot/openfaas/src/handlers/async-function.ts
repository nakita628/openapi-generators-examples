import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const asyncFunctionHandler = new Hono()
  .post(
    '/async-function/:functionName',
    sValidator('param', v.object({ functionName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/async-function/:functionName.:namespace',
    sValidator('param', v.object({ functionName: v.string(), namespace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
