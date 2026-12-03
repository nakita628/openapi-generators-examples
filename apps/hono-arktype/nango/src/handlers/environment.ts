import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const environmentHandler = new Hono().post(
  '/environment/webhook-signing-key/rotate',
  sValidator(
    'json',
    type({
      'webhook_signing_key?': type('string.uuid')
        .and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
        )
        .describe(
          'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
        ),
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
