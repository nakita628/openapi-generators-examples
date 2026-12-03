import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const topicsHandler = new Hono()
  .get(
    '/topics/private-messages-sent/:username.json',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/private-messages/:username.json',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
