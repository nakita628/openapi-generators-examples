import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const functionHandler = new Hono()
  .post(
    '/function/:functionName',
    tbValidator('param', Type.Object({ functionName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/function/:functionName.:namespace',
    tbValidator('param', Type.Object({ functionName: Type.String(), namespace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
