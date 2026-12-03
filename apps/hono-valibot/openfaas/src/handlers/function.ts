import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const functionHandler = new Hono()
  .post(
    '/function/:functionName',
    sValidator('param', v.object({ functionName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/function/:functionName.:namespace',
    sValidator('param', v.object({ functionName: v.string(), namespace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
