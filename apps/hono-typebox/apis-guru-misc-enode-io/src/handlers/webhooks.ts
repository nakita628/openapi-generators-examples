import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const webhooksHandler = new Hono()
  .put(
    '/webhooks/firehose',
    tbValidator(
      'json',
      Type.Object({
        secret: Type.Optional(
          Type.String({
            description: 'A cryptographically secure secret, generated and provided by your client',
            examples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'],
          }),
        ),
        url: Type.Optional(
          Type.String({
            description:
              'The HTTPS url to which Enode should POST the event payload when a watched property changes',
            examples: ['https://brainpower.co/enode-webhooks/firehose'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks/firehose/test', (c) => { throw new Error('Not implemented') })
