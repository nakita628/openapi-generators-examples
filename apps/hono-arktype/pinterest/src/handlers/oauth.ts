import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OauthAccessTokenCreateSchema, TokenRevocationRequestCreateSchema } from '../components'

export const oauthHandler = new Hono()
  .post('/oauth/conversion_token', (c) => { throw new Error('Not implemented') })
  .post('/oauth/token', sValidator('form', OauthAccessTokenCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth/token/revoke', sValidator('form', TokenRevocationRequestCreateSchema), (c) => { throw new Error('Not implemented') })
