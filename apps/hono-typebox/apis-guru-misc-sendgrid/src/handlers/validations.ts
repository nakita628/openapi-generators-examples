import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const validationsHandler = new Hono().post(
  '/validations/email',
  tbValidator(
    'json',
    Type.Object(
      {
        email: Type.String({ description: 'The email address that you want to validate.' }),
        source: Type.Optional(
          Type.String({
            description: 'A one-word classifier for where this validation originated.',
          }),
        ),
      },
      { examples: [{ email: 'example@example.com', source: 'signup' }] },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
