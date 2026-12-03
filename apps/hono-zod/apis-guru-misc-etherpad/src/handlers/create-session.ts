import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const createSessionHandler = new Hono()
  .get(
    '/createSession',
    sValidator(
      'query',
      z.object({
        groupID: z.string().exactOptional(),
        authorID: z.string().exactOptional(),
        validUntil: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createSession',
    sValidator(
      'query',
      z.object({
        groupID: z.string().exactOptional(),
        authorID: z.string().exactOptional(),
        validUntil: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
