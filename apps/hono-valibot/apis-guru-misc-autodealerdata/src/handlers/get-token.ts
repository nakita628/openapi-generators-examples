import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getTokenHandler = new Hono()
  .get(
    '/getToken',
    sValidator('query', v.object({ apiID: v.string(), apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getToken',
    sValidator('query', v.object({ apiID: v.string(), apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
