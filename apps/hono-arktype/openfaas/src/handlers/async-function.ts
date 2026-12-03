import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const asyncFunctionHandler = new Hono()
  .post(
    '/async-function/:functionName',
    sValidator('param', type({ functionName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/async-function/:functionName.:namespace',
    sValidator('param', type({ functionName: 'string', namespace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
