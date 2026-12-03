import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const internalHandler = new Hono()
  .get('/internal/folder_paths', (c) => { throw new Error('Not implemented') })
  .get('/internal/logs', (c) => { throw new Error('Not implemented') })
  .get('/internal/logs/raw', (c) => { throw new Error('Not implemented') })
  .patch(
    '/internal/logs/subscribe',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String.annotate({ description: 'WebSocket client ID' }),
          enabled: Schema.Boolean.annotate({
            description: 'Enable or disable log streaming for this client',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
