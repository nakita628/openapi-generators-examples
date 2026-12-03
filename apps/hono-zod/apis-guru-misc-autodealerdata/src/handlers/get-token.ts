import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getTokenHandler = new Hono()
  .get(
    '/getToken',
    sValidator('query', z.object({ apiID: z.string(), apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getToken',
    sValidator('query', z.object({ apiID: z.string(), apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
