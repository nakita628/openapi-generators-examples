import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const securityHandler = new Hono()
  .get('/security/csrf_token/', (c) => { throw new Error('Not implemented') })
  .post(
    '/security/login',
    sValidator(
      'json',
      type({
        'password?': type('string').describe('The password for authentication'),
        'provider?': type("'db' | 'ldap'").describe('Choose an authentication provider'),
        'refresh?': type('boolean').describe('If true a refresh token is provided also'),
        'username?': type('string').describe('The username for authentication'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/security/refresh', (c) => { throw new Error('Not implemented') })
