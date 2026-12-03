import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const createGroupIfNotExistsForHandler = new Hono()
  .get(
    '/createGroupIfNotExistsFor',
    sValidator('query', z.object({ groupMapper: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createGroupIfNotExistsFor',
    sValidator('query', z.object({ groupMapper: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
