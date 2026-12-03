import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AuthenticatePayloadSchema, RefreshTokenPayloadSchema } from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/api-key',
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/refresh',
    sValidator('json', Schema.toStandardSchemaV1(RefreshTokenPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
