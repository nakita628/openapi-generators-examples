import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiKeyHandler = new Hono()
  .get('/api_key', (c) => { throw new Error('Not implemented') })
  .delete('/api_key', (c) => { throw new Error('Not implemented') })
  .patch(
    '/api_key',
    sValidator(
      'form',
      z.object({
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'API Key expiration date', examples: ['2000-01-01T01:00:00Z'] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Internal name for the API Key.  For your use.',
            examples: ['My Main API Key'],
          })
          .exactOptional(),
        permission_set: z
          .enum(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app'])
          .meta({
            description:
              'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
            examples: ['full'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
