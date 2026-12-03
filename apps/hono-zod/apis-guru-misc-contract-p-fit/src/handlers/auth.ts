import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  APIKeyRequestSchema,
  AuthModelSchema,
  ResetPasswordModelPostSchema,
  TokenModelBaseSchema,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', AuthModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/api-key',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/api-key',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/api-key/inbox/:inbox_id',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/api-key/inbox/:inbox_id',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/api-key/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth/api-key/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/auth/api-key/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/ephemeral',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/get_JWT',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', TokenModelBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/reset_password', sValidator('json', ResetPasswordModelPostSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/token',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', TokenModelBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
