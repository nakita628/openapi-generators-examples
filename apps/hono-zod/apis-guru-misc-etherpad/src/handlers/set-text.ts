import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const setTextHandler = new Hono()
  .get(
    '/setText',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setText',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
