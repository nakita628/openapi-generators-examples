import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const internalHandler = new Hono()
  .get('/internal/folder_paths', (c) => { throw new Error('Not implemented') })
  .get('/internal/logs', (c) => { throw new Error('Not implemented') })
  .get('/internal/logs/raw', (c) => { throw new Error('Not implemented') })
  .patch(
    '/internal/logs/subscribe',
    sValidator(
      'json',
      v.object({
        clientId: v.pipe(v.string(), v.description('WebSocket client ID')),
        enabled: v.pipe(
          v.boolean(),
          v.description('Enable or disable log streaming for this client'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
