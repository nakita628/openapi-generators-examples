import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiKeysCreateHandler = new Hono().post(
  '/apiKeys.create',
  tbValidator(
    'json',
    Type.Object({
      name: Type.String({ maxLength: 255, description: 'A name to identify the API key.' }),
      expiresAt: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'An optional date and time when the key should expire.',
        }),
      ),
      scope: Type.Optional(
        Type.Array(Type.String(), {
          description: 'An optional list of scopes to restrict which endpoints the key can access.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
