import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ServerErrorSchema } from '../components'

export const serverErrorHandler = new Hono().post(
  '/server-error',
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
  sValidator('json', ServerErrorSchema),
  (c) => { throw new Error('Not implemented') },
)
