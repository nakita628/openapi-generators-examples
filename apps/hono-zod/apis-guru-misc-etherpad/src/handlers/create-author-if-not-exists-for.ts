import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const createAuthorIfNotExistsForHandler = new Hono()
  .get(
    '/createAuthorIfNotExistsFor',
    sValidator(
      'query',
      z.object({ authorMapper: z.string().exactOptional(), name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createAuthorIfNotExistsFor',
    sValidator(
      'query',
      z.object({ authorMapper: z.string().exactOptional(), name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
