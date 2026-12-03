import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const forgotUsernameHandler = new Hono().put(
  '/forgot-username',
  tbValidator(
    'json',
    Type.Object(
      {
        country: Type.Optional(
          Type.String({
            description:
              'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
          }),
        ),
        email: Type.Optional(
          Type.String({
            description: 'Your email. This is required if phone_number is not present.',
          }),
        ),
        phone_number: Type.Optional(
          Type.Number({
            description: 'Your phone number. This is required if email is not present.',
          }),
        ),
      },
      { examples: [{ country: 'US', phone_number: '3108147982' }] },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
