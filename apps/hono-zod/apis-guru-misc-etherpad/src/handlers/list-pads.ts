import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listPadsHandler = new Hono()
  .get(
    '/listPads',
    sValidator('query', z.object({ groupID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listPads',
    sValidator('query', z.object({ groupID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
