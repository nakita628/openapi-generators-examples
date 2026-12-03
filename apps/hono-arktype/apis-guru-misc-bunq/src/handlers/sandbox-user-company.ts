import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SandboxUserCompanySchema } from '../components'

export const sandboxUserCompanyHandler = new Hono().post(
  '/sandbox-user-company',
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
  sValidator('json', SandboxUserCompanySchema),
  (c) => { throw new Error('Not implemented') },
)
