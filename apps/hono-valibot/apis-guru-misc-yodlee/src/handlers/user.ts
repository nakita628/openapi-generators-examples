import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateUserRequestSchema, UserRequestSchema } from '../components'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .put('/user', sValidator('json', UpdateUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/user/accessTokens', sValidator('query', v.object({ appIds: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/user/logout', (c) => { throw new Error('Not implemented') })
  .post('/user/register', sValidator('json', UserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/samlLogin',
    sValidator(
      'query',
      v.object({ issuer: v.string(), samlResponse: v.string(), source: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/unregister', (c) => { throw new Error('Not implemented') })
