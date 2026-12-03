import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const resetPasswordHandler = new Hono()
  .post(
    '/reset-password/request',
    describeRoute({ tags: ['Authentication'], responses: { '302': { description: 'Found' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reset-password',
    describeRoute({ tags: ['Authentication'], responses: { '302': { description: 'Found' } } }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          passwordConfirmation: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
