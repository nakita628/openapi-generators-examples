import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  PostOAuth2RevokeSchema,
  PostOAuth2TokenSchema,
  PostOAuth2TokenRefreshAccessTokenSchema,
} from '../components'

export const oauth2Handler = new Hono()
  .post('/oauth2/revoke', tbValidator('form', PostOAuth2RevokeSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/token', tbValidator('form', PostOAuth2TokenSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/token#refresh',
    tbValidator('form', PostOAuth2TokenRefreshAccessTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
