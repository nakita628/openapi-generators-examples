import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const appendTextHandler = new Hono()
  .get(
    '/appendText',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appendText',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
