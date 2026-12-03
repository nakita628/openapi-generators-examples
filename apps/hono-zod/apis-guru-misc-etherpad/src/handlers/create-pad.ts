import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const createPadHandler = new Hono()
  .get(
    '/createPad',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createPad',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
