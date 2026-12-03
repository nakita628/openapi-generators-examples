import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const emailHandler = new Hono()
  .post(
    '/email/referral',
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    sValidator('json', type({ emails: 'string.email[]', message: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/welcome/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
