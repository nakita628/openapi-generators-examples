import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const internalHandler = new Hono()
  .get('/internal/folder_paths', (c) => { throw new Error('Not implemented') })
  .get('/internal/logs', (c) => { throw new Error('Not implemented') })
  .get('/internal/logs/raw', (c) => { throw new Error('Not implemented') })
  .patch(
    '/internal/logs/subscribe',
    tbValidator(
      'json',
      Type.Object({
        clientId: Type.String({ description: 'WebSocket client ID' }),
        enabled: Type.Boolean({ description: 'Enable or disable log streaming for this client' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
