import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OAuth2ClientSchema } from '../components'

export const oauth2Handler = new Hono()
  .get('/oauth2/auth', (c) => { throw new Error('Not implemented') })
  .post('/oauth2/device/auth', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/device/verify', (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/register',
    sValidator('json', Schema.toStandardSchemaV1(OAuth2ClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/register/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/oauth2/register/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(OAuth2ClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth2/register/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/revoke',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String),
          client_secret: Schema.optionalKey(Schema.String),
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/sessions/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/token',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
          grant_type: Schema.String,
          redirect_uri: Schema.optionalKey(Schema.String),
          refresh_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
