import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const githubHandler = new Hono()
  .get('/github', (c) => { throw new Error('Not implemented') })
  .get('/github/applications', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/callback',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          error: Schema.optionalKey(Schema.String),
          error_description: Schema.optionalKey(Schema.String),
          error_uri: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/github/emails', (c) => { throw new Error('Not implemented') })
  .get('/github/keys', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/link',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.optionalKey(Schema.String),
          redirectUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/github/link', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/login',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          redirectUrl: Schema.optionalKey(Schema.String),
          fromAuthorize: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/github/redeploy',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.optionalKey(Schema.String),
          'x-github-event': Schema.optionalKey(Schema.String),
          'x-hub-signature': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/signup',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          redirectUrl: Schema.optionalKey(Schema.String),
          fromAuthorize: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/github/signup',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          otherId: Schema.optionalKey(Schema.String),
          otherEmail: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          autoLink: Schema.optionalKey(Schema.String),
          terms: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/github/username', (c) => { throw new Error('Not implemented') })
