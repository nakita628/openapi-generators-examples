import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getHtmlHandler = new Hono()
  .get(
    '/getHTML',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getHTML',
    sValidator(
      'query',
      z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
