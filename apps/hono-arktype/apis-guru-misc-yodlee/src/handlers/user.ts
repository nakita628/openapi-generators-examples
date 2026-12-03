import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateUserRequestSchema, UserRequestSchema } from '../components'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .put('/user', sValidator('json', UpdateUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/user/accessTokens', sValidator('query', type({ appIds: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/user/logout', (c) => { throw new Error('Not implemented') })
  .post('/user/register', sValidator('json', UserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/samlLogin',
    sValidator('query', type({ issuer: 'string', samlResponse: 'string', 'source?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/unregister', (c) => { throw new Error('Not implemented') })
