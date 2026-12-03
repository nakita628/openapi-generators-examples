import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webhooksHandler = new Hono()
  .put(
    '/webhooks/firehose',
    sValidator(
      'json',
      z.object({
        secret: z
          .string()
          .meta({
            description: 'A cryptographically secure secret, generated and provided by your client',
            examples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The HTTPS url to which Enode should POST the event payload when a watched property changes',
            examples: ['https://brainpower.co/enode-webhooks/firehose'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks/firehose/test', (c) => { throw new Error('Not implemented') })
