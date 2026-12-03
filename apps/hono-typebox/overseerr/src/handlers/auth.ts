import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authHandler = new Hono()
  .get('/auth/me', (c) => { throw new Error('Not implemented') })
  .post('/auth/plex', tbValidator('json', Type.Object({ authToken: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/local',
    tbValidator('json', Type.Object({ email: Type.String(), password: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/reset-password',
    tbValidator('json', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset-password/:guid',
    tbValidator(
      'param',
      Type.Object({ guid: Type.String({ examples: ['9afef5a7-ec89-4d5f-9397-261e96970b50'] }) }),
    ),
    tbValidator('json', Type.Object({ password: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
