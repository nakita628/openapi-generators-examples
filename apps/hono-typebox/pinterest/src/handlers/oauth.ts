import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OauthAccessTokenCreateSchema, TokenRevocationRequestCreateSchema } from '../components'

export const oauthHandler = new Hono()
  .post('/oauth/conversion_token', (c) => { throw new Error('Not implemented') })
  .post('/oauth/token', tbValidator('form', OauthAccessTokenCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth/token/revoke', tbValidator('form', TokenRevocationRequestCreateSchema), (c) => { throw new Error('Not implemented') })
