import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const passwordForgottenHandler = new Hono()
  .get('/password_forgotten', (c) => { throw new Error('Not implemented') })
  .post(
    '/password_forgotten',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          login: Schema.optionalKey(Schema.String),
          drop_tokens: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ testerpass: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/password_forgotten/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/password_forgotten/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pass: Schema.optionalKey(Schema.String),
          pass2: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
