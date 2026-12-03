import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deletePadHandler = new Hono()
  .get(
    '/deletePad',
    sValidator('query', z.object({ padID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deletePad',
    sValidator('query', z.object({ padID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
