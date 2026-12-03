import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authHandler = new Hono()
  .get('/auth/me', (c) => { throw new Error('Not implemented') })
  .post('/auth/plex', sValidator('json', v.object({ authToken: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/local',
    sValidator('json', v.object({ email: v.string(), password: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .post('/auth/reset-password', sValidator('json', v.object({ email: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/reset-password/:guid',
    sValidator(
      'param',
      v.object({
        guid: v.pipe(
          v.string(),
          v.metadata({ examples: ['9afef5a7-ec89-4d5f-9397-261e96970b50'] }),
        ),
      }),
    ),
    sValidator('json', v.object({ password: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
