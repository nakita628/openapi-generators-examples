import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  APIKeyRequestSchema,
  AuthModelSchema,
  ResetPasswordModelPostSchema,
  TokenModelBaseSchema,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth',
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', AuthModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/api-key', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/api-key',
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/api-key/inbox/:inbox_id',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/api-key/inbox/:inbox_id',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/api-key/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth/api-key/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/auth/api-key/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/ephemeral', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/get_JWT',
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', TokenModelBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/reset_password', sValidator('json', ResetPasswordModelPostSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/token',
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', TokenModelBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
