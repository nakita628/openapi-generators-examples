import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  OAuthBackchannelLogoutDtoSchema,
  OAuthCallbackDtoSchema,
  OAuthConfigDtoSchema,
} from '../components'

export const oauthHandler = new Hono()
  .post('/oauth/authorize', sValidator('json', OAuthConfigDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth/backchannel-logout', sValidator('form', OAuthBackchannelLogoutDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth/callback', sValidator('json', OAuthCallbackDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth/link', sValidator('json', OAuthCallbackDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/oauth/mobile-redirect', (c) => { throw new Error('Not implemented') })
  .post('/oauth/unlink', (c) => { throw new Error('Not implemented') })
