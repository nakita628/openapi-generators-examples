import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const webhooksHandler = new Hono()
  .put(
    '/webhooks/firehose',
    sValidator(
      'json',
      v.partial(
        v.object({
          secret: v.pipe(
            v.string(),
            v.description(
              'A cryptographically secure secret, generated and provided by your client',
            ),
            v.metadata({ examples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'] }),
          ),
          url: v.pipe(
            v.string(),
            v.description(
              'The HTTPS url to which Enode should POST the event payload when a watched property changes',
            ),
            v.metadata({ examples: ['https://brainpower.co/enode-webhooks/firehose'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks/firehose/test', (c) => { throw new Error('Not implemented') })
