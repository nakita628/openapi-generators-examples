import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const environmentHandler = new Hono().post(
  '/environment/webhook-signing-key/rotate',
  tbValidator(
    'json',
    Type.Object(
      {
        webhook_signing_key: Type.Optional(
          Type.String({
            format: 'uuid',
            pattern:
              '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$',
            description:
              'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
            examples: ['8a27fe09-327c-43ec-8f75-b1f212904f45'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
