import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  OAuthBackchannelLogoutDtoSchema,
  OAuthCallbackDtoSchema,
  OAuthConfigDtoSchema,
} from '../components'

export const oauthHandler = new Hono()
  .post(
    '/oauth/authorize',
    sValidator('json', Schema.toStandardSchemaV1(OAuthConfigDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/backchannel-logout',
    sValidator('form', Schema.toStandardSchemaV1(OAuthBackchannelLogoutDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/callback',
    sValidator('json', Schema.toStandardSchemaV1(OAuthCallbackDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/link',
    sValidator('json', Schema.toStandardSchemaV1(OAuthCallbackDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/mobile-redirect', (c) => { throw new Error('Not implemented') })
  .post('/oauth/unlink', (c) => { throw new Error('Not implemented') })
