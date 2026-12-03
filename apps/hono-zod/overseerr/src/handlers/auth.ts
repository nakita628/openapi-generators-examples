import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authHandler = new Hono()
  .get('/auth/me', (c) => { throw new Error('Not implemented') })
  .post('/auth/plex', sValidator('json', z.object({ authToken: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/local',
    sValidator('json', z.object({ email: z.string(), password: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .post('/auth/reset-password', sValidator('json', z.object({ email: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/reset-password/:guid',
    sValidator(
      'param',
      z.object({ guid: z.string().meta({ examples: ['9afef5a7-ec89-4d5f-9397-261e96970b50'] }) }),
    ),
    sValidator('json', z.object({ password: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
