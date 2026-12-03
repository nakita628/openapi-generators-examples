import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const asyncFunctionHandler = new Hono()
  .post(
    '/async-function/:functionName',
    tbValidator('param', Type.Object({ functionName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/async-function/:functionName.:namespace',
    tbValidator('param', Type.Object({ functionName: Type.String(), namespace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
