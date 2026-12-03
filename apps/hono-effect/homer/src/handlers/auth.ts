import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LoginRequestSchema, OAuth2TokenExchangeSchema } from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/sessions',
    sValidator('json', Schema.toStandardSchemaV1(LoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/sessions/:sessionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/providers', (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/oauth2/:provider/redirect',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/oauth2/:provider/callback',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/oauth2/token',
    sValidator('json', Schema.toStandardSchemaV1(OAuth2TokenExchangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
