import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OAuthTokenGenerateRequestSchema, OAuthTokenRefreshRequestSchema } from '../components'

export const oauthHandler = new Hono()
  .post(
    '/oauth/token',
    sValidator('json', Schema.toStandardSchemaV1(OAuthTokenGenerateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token?refresh',
    sValidator('json', Schema.toStandardSchemaV1(OAuthTokenRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
