import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  PostOAuth2RevokeSchema,
  PostOAuth2TokenSchema,
  PostOAuth2TokenRefreshAccessTokenSchema,
} from '../components'

export const oauth2Handler = new Hono()
  .post('/oauth2/revoke', sValidator('form', PostOAuth2RevokeSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/token', sValidator('form', PostOAuth2TokenSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/token#refresh',
    sValidator('form', PostOAuth2TokenRefreshAccessTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
