import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MessageVisibilityUpdateSchema } from '../components'

export const chatHandler = new Hono()
  .get(
    '/chat',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/register',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-forwarded-user': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ displayName: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/chat/register', (c) => { throw new Error('Not implemented') })
  .post(
    '/chat/messagevisibility',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MessageVisibilityUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/setenabled',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
