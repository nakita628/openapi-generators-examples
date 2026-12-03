import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const setPublicStatusHandler = new Hono()
  .get(
    '/setPublicStatus',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), publicStatus: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setPublicStatus',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), publicStatus: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
