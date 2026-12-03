import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const inboxHandler = new Hono().post(
  '/inbox/:username',
  sValidator('param', type({ username: 'string' })),
  sValidator('form', type({ text: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
