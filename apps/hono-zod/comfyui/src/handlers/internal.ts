import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const internalHandler = new Hono()
  .get('/internal/folder_paths', (c) => { throw new Error('Not implemented') })
  .get('/internal/logs', (c) => { throw new Error('Not implemented') })
  .get('/internal/logs/raw', (c) => { throw new Error('Not implemented') })
  .patch(
    '/internal/logs/subscribe',
    sValidator(
      'json',
      z.object({
        clientId: z.string().meta({ description: 'WebSocket client ID' }),
        enabled: z
          .boolean()
          .meta({ description: 'Enable or disable log streaming for this client' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
