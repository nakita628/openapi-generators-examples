import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const saveRevisionHandler = new Hono()
  .get(
    '/saveRevision',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/saveRevision',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
