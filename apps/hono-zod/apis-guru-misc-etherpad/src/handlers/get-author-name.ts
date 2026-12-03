import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getAuthorNameHandler = new Hono()
  .get(
    '/getAuthorName',
    sValidator('query', z.object({ authorID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getAuthorName',
    sValidator('query', z.object({ authorID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
