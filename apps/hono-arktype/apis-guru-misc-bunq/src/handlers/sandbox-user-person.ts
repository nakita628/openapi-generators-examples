import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SandboxUserPersonSchema } from '../components'

export const sandboxUserPersonHandler = new Hono().post(
  '/sandbox-user-person',
  sValidator(
    'header',
    type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    }),
  ),
  sValidator('json', SandboxUserPersonSchema),
  (c) => { throw new Error('Not implemented') },
)
