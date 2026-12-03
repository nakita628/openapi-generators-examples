import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ConsentRequestSchema, ClientRegistrationRequestSchema } from '../components'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          redirect_uri: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          response_type: Schema.optionalKey(Schema.String),
          code_challenge: Schema.optionalKey(Schema.String),
          code_challenge_method: Schema.optionalKey(Schema.String),
          resource: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize',
    sValidator('json', Schema.toStandardSchemaV1(ConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorize/context',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          redirect_uri: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/register',
    sValidator('json', Schema.toStandardSchemaV1(ClientRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/revoke',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
          redirect_uri: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          code_verifier: Schema.optionalKey(Schema.String),
          refresh_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
