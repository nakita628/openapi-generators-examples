import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  OAuthTokenRequestSchema,
  OAuthIntrospectRequestSchema,
  OAuthRevokeRequestSchema,
} from '../components'

export const oauthHandler = new Hono()
  .post(
    '/oauth/token',
    sValidator('json', Schema.toStandardSchemaV1(OAuthTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/introspect',
    sValidator('json', Schema.toStandardSchemaV1(OAuthIntrospectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/revoke',
    sValidator('json', Schema.toStandardSchemaV1(OAuthRevokeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
