import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const setHtmlHandler = new Hono()
  .get(
    '/setHTML',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), html: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setHTML',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), html: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
