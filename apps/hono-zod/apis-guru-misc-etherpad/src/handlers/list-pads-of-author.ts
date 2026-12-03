import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listPadsOfAuthorHandler = new Hono()
  .get(
    '/listPadsOfAuthor',
    sValidator('query', z.object({ authorID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listPadsOfAuthor',
    sValidator('query', z.object({ authorID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
