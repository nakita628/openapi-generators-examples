import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MessageVisibilityUpdateSchema } from '../components'

export const chatHandler = new Hono()
  .get('/chat', sValidator('query', type({ accessToken: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/chat/register',
    sValidator('header', type({ 'x-forwarded-user?': 'string' })),
    sValidator('json', type({ 'displayName?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/chat/register', (c) => { throw new Error('Not implemented') })
  .post(
    '/chat/messagevisibility',
    sValidator('query', type({ accessToken: 'string' })),
    sValidator('json', MessageVisibilityUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/setenabled',
    sValidator('query', type({ accessToken: 'string' })),
    sValidator('json', type({ 'userId?': 'string', 'enabled?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
