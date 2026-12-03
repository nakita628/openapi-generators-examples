import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const topicsHandler = new Hono()
  .get(
    '/topics/private-messages/:username.json',
    sValidator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/private-messages-sent/:username.json',
    sValidator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
