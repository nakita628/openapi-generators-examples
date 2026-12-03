import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  APIKeyRequestSchema,
  AuthModelSchema,
  ResetPasswordModelPostSchema,
  TokenModelBaseSchema,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', AuthModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/api-key',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/api-key',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/api-key/inbox/:inbox_id',
    sValidator('param', v.object({ inbox_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/api-key/inbox/:inbox_id',
    sValidator('param', v.object({ inbox_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/api-key/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth/api-key/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/auth/api-key/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/ephemeral',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/get_JWT',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', TokenModelBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/reset_password', sValidator('json', ResetPasswordModelPostSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/token',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', TokenModelBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
