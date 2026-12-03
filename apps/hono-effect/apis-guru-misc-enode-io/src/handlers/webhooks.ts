import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const webhooksHandler = new Hono()
  .put(
    '/webhooks/firehose',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cryptographically secure secret, generated and provided by your client',
              jsonSchemaExamples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The HTTPS url to which Enode should POST the event payload when a watched property changes',
              jsonSchemaExamples: ['https://brainpower.co/enode-webhooks/firehose'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks/firehose/test', (c) => { throw new Error('Not implemented') })
