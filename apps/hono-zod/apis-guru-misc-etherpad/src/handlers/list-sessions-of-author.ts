import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listSessionsOfAuthorHandler = new Hono()
  .get(
    '/listSessionsOfAuthor',
    sValidator('query', z.object({ authorID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listSessionsOfAuthor',
    sValidator('query', z.object({ authorID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
