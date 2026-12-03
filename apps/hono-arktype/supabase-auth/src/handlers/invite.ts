import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const inviteHandler = new Hono().post(
  '/invite',
  sValidator('json', type({ email: 'string', 'data?': type({}) })),
  (c) => { throw new Error('Not implemented') },
)
