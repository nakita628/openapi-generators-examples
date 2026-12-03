import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getLastEditedHandler = new Hono()
  .get(
    '/getLastEdited',
    sValidator('query', z.object({ padID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getLastEdited',
    sValidator('query', z.object({ padID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
