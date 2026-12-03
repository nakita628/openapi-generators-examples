import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const securityHandler = new Hono()
  .get('/security/csrf_token/', (c) => { throw new Error('Not implemented') })
  .post(
    '/security/login',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The password for authentication',
              jsonSchemaExamples: ['complex-password'],
            }),
          ),
          provider: Schema.optionalKey(
            Schema.Literals(['db', 'ldap']).annotate({
              description: 'Choose an authentication provider',
              jsonSchemaExamples: ['db'],
            }),
          ),
          refresh: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true a refresh token is provided also',
              jsonSchemaExamples: [true],
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The username for authentication',
              jsonSchemaExamples: ['admin'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/security/refresh', (c) => { throw new Error('Not implemented') })
