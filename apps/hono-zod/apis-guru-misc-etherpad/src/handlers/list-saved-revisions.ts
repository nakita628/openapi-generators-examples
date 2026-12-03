import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listSavedRevisionsHandler = new Hono()
  .get(
    '/listSavedRevisions',
    sValidator('query', z.object({ padID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listSavedRevisions',
    sValidator('query', z.object({ padID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
