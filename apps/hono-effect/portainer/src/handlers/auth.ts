import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AuthAuthenticatePayloadSchema, AuthOauthPayloadSchema } from '../components'

export const authHandler = new Hono()
  .post(
    '/auth',
    sValidator('json', Schema.toStandardSchemaV1(AuthAuthenticatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/oauth/validate',
    sValidator('json', Schema.toStandardSchemaV1(AuthOauthPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
