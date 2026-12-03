import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OauthAccessTokenCreateSchema, TokenRevocationRequestCreateSchema } from '../components'

export const oauthHandler = new Hono()
  .post('/oauth/conversion_token', (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth/token',
    sValidator('form', Schema.toStandardSchemaV1(OauthAccessTokenCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token/revoke',
    sValidator('form', Schema.toStandardSchemaV1(TokenRevocationRequestCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
