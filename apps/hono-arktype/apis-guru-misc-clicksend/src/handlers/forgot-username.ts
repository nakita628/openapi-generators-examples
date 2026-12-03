import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const forgotUsernameHandler = new Hono().put(
  '/forgot-username',
  sValidator(
    'json',
    type({
      'country?': type('string').describe(
        'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
      ),
      'email?': type('string').describe(
        'Your email. This is required if phone_number is not present.',
      ),
      'phone_number?': type('number').describe(
        'Your phone number. This is required if email is not present.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
