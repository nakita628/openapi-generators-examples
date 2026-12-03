import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const functionHandler = new Hono()
  .post(
    '/function/:functionName',
    sValidator('param', z.object({ functionName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/function/:functionName.:namespace',
    sValidator('param', z.object({ functionName: z.string(), namespace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
