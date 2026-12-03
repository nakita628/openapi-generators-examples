import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const securityHandler = new Hono()
  .get('/security/csrf_token/', (c) => { throw new Error('Not implemented') })
  .post(
    '/security/login',
    sValidator(
      'json',
      z.object({
        password: z
          .string()
          .meta({ description: 'The password for authentication', examples: ['complex-password'] })
          .exactOptional(),
        provider: z
          .enum(['db', 'ldap'])
          .meta({ description: 'Choose an authentication provider', examples: ['db'] })
          .exactOptional(),
        refresh: z
          .boolean()
          .meta({ description: 'If true a refresh token is provided also', examples: [true] })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'The username for authentication', examples: ['admin'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/security/refresh', (c) => { throw new Error('Not implemented') })
