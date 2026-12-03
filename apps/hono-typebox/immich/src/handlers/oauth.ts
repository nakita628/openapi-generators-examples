import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  OAuthBackchannelLogoutDtoSchema,
  OAuthCallbackDtoSchema,
  OAuthConfigDtoSchema,
} from '../components'

export const oauthHandler = new Hono()
  .post('/oauth/authorize', tbValidator('json', OAuthConfigDtoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth/backchannel-logout',
    tbValidator('form', OAuthBackchannelLogoutDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth/callback', tbValidator('json', OAuthCallbackDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth/link', tbValidator('json', OAuthCallbackDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/oauth/mobile-redirect', (c) => { throw new Error('Not implemented') })
  .post('/oauth/unlink', (c) => { throw new Error('Not implemented') })
