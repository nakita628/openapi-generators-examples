import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateUserRequestSchema, UserRequestSchema } from '../components'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .put('/user', sValidator('json', UpdateUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/user/accessTokens', sValidator('query', z.object({ appIds: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/user/logout', (c) => { throw new Error('Not implemented') })
  .post('/user/register', sValidator('json', UserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/samlLogin',
    sValidator(
      'query',
      z.object({
        issuer: z.string(),
        samlResponse: z.string(),
        source: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/unregister', (c) => { throw new Error('Not implemented') })
