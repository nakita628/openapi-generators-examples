import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const avatarHandler = new Hono().get(
  '/avatar/contact/:contactId',
  sValidator('param', type({ contactId: 'string' })),
  sValidator('query', type({ 'rc_uid?': 'string', 'rc_token?': 'string', 'format?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
