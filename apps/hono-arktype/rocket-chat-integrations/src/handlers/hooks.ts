import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const hooksHandler = new Hono()
  .get(
    '/hooks/:integrationId/:token',
    sValidator('param', type({ integrationId: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks/:integrationId/:token',
    sValidator('param', type({ integrationId: 'string', token: 'string' })),
    sValidator('json', type({ text: type('string').describe('The message text to post.') })),
    (c) => { throw new Error('Not implemented') },
  )
