import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  PostOAuth2RevokeSchema,
  PostOAuth2TokenSchema,
  PostOAuth2TokenRefreshAccessTokenSchema,
} from '../components'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/revoke',
    sValidator('form', Schema.toStandardSchemaV1(PostOAuth2RevokeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/token',
    sValidator('form', Schema.toStandardSchemaV1(PostOAuth2TokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/token#refresh',
    sValidator('form', Schema.toStandardSchemaV1(PostOAuth2TokenRefreshAccessTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
