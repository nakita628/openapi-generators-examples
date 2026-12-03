import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deleteGroupHandler = new Hono()
  .get(
    '/deleteGroup',
    sValidator('query', z.object({ groupID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deleteGroup',
    sValidator('query', z.object({ groupID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
