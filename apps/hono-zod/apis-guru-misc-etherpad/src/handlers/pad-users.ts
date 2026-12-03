import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const padUsersHandler = new Hono()
  .get('/padUsers', sValidator('query', z.object({ padID: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/padUsers',
    sValidator('query', z.object({ padID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
