import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AuthTokenRequestSchema, RefreshTokenRequestSchema } from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/refresh',
    sValidator('json', Schema.toStandardSchemaV1(RefreshTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/token',
    sValidator('json', Schema.toStandardSchemaV1(AuthTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
