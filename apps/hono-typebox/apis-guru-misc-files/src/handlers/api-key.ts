import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiKeyHandler = new Hono()
  .get('/api_key', (c) => { throw new Error('Not implemented') })
  .delete('/api_key', (c) => { throw new Error('Not implemented') })
  .patch(
    '/api_key',
    tbValidator(
      'form',
      Type.Object({
        expires_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'API Key expiration date',
            examples: ['2000-01-01T01:00:00Z'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description: 'Internal name for the API Key.  For your use.',
            examples: ['My Main API Key'],
          }),
        ),
        permission_set: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('full'),
              Type.Literal('desktop_app'),
              Type.Literal('sync_app'),
              Type.Literal('office_integration'),
              Type.Literal('mobile_app'),
            ],
            {
              description:
                'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
              examples: ['full'],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
