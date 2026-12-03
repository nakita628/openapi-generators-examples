import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const restoreRevisionHandler = new Hono()
  .get(
    '/restoreRevision',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restoreRevision',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
