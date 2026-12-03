import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listSessionsOfGroupHandler = new Hono()
  .get(
    '/listSessionsOfGroup',
    sValidator('query', z.object({ groupID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listSessionsOfGroup',
    sValidator('query', z.object({ groupID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
