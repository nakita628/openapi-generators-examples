import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const webhooksHandler = new Hono()
  .put(
    '/webhooks/firehose',
    sValidator(
      'json',
      type({
        'secret?': type('string').describe(
          'A cryptographically secure secret, generated and provided by your client',
        ),
        'url?': type('string').describe(
          'The HTTPS url to which Enode should POST the event payload when a watched property changes',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks/firehose/test', (c) => { throw new Error('Not implemented') })
