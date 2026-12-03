import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const linkHandler = new Hono().post(
  '/link',
  tbValidator(
    'json',
    Type.Object(
      {
        deviceId: Type.String(),
        identification: Type.Object(
          {
            email: Type.Optional(
              Type.String({ format: 'email', description: 'Email address of the user' }),
            ),
            userId: Type.Optional(
              Type.String({ description: 'Unique identifier for the user in your database' }),
            ),
          },
          { minProperties: 1, description: 'User identification requires a userId, email or both' },
        ),
      },
      { description: 'Link web activity to user' },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
