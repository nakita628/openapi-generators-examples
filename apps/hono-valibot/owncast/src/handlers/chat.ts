import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MessageVisibilityUpdateSchema } from '../components'

export const chatHandler = new Hono()
  .get('/chat', sValidator('query', v.object({ accessToken: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/chat/register',
    sValidator('header', v.partial(v.object({ 'x-forwarded-user': v.string() }))),
    sValidator('json', v.partial(v.object({ displayName: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/chat/register', (c) => { throw new Error('Not implemented') })
  .post(
    '/chat/messagevisibility',
    sValidator('query', v.object({ accessToken: v.string() })),
    sValidator('json', MessageVisibilityUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/setenabled',
    sValidator('query', v.object({ accessToken: v.string() })),
    sValidator('json', v.partial(v.object({ userId: v.string(), enabled: v.boolean() }))),
    (c) => { throw new Error('Not implemented') },
  )
