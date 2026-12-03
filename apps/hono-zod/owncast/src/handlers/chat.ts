import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MessageVisibilityUpdateSchema } from '../components'

export const chatHandler = new Hono()
  .get('/chat', sValidator('query', z.object({ accessToken: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/chat/register',
    sValidator('header', z.object({ 'x-forwarded-user': z.string().exactOptional() })),
    sValidator('json', z.object({ displayName: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/chat/register', (c) => { throw new Error('Not implemented') })
  .post(
    '/chat/messagevisibility',
    sValidator('query', z.object({ accessToken: z.string() })),
    sValidator('json', MessageVisibilityUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/setenabled',
    sValidator('query', z.object({ accessToken: z.string() })),
    sValidator(
      'json',
      z.object({ userId: z.string().exactOptional(), enabled: z.boolean().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
