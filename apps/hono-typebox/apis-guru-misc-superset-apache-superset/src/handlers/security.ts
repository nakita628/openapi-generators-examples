import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const securityHandler = new Hono()
  .get('/security/csrf_token/', (c) => { throw new Error('Not implemented') })
  .post(
    '/security/login',
    tbValidator(
      'json',
      Type.Object({
        password: Type.Optional(
          Type.String({
            description: 'The password for authentication',
            examples: ['complex-password'],
          }),
        ),
        provider: Type.Optional(
          Type.Union([Type.Literal('db'), Type.Literal('ldap')], {
            description: 'Choose an authentication provider',
            examples: ['db'],
          }),
        ),
        refresh: Type.Optional(
          Type.Boolean({
            description: 'If true a refresh token is provided also',
            examples: [true],
          }),
        ),
        username: Type.Optional(
          Type.String({ description: 'The username for authentication', examples: ['admin'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/security/refresh', (c) => { throw new Error('Not implemented') })
