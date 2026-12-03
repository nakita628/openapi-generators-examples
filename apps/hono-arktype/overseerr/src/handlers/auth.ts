import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authHandler = new Hono()
  .get('/auth/me', (c) => { throw new Error('Not implemented') })
  .post('/auth/plex', sValidator('json', type({ authToken: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/auth/local', sValidator('json', type({ email: 'string', password: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .post('/auth/reset-password', sValidator('json', type({ email: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/reset-password/:guid',
    sValidator('param', type({ guid: 'string' })),
    sValidator('json', type({ password: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
