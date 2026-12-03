import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getSavedRevisionsCountHandler = new Hono()
  .get(
    '/getSavedRevisionsCount',
    sValidator('query', z.object({ padID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getSavedRevisionsCount',
    sValidator('query', z.object({ padID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
