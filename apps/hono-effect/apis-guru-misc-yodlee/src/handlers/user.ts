import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateUserRequestSchema, UserRequestSchema } from '../components'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .put('/user', sValidator('json', Schema.toStandardSchemaV1(UpdateUserRequestSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/accessTokens',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ appIds: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/user/register',
    sValidator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/samlLogin',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issuer: Schema.String,
          samlResponse: Schema.String,
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/unregister', (c) => { throw new Error('Not implemented') })
