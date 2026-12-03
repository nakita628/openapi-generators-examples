import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const forgotUsernameHandler = new Hono().put(
  '/forgot-username',
  sValidator(
    'json',
    v.pipe(
      v.partial(
        v.object({
          country: v.pipe(
            v.string(),
            v.description(
              'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
            ),
          ),
          email: v.pipe(
            v.string(),
            v.description('Your email. This is required if phone_number is not present.'),
          ),
          phone_number: v.pipe(
            v.number(),
            v.description('Your phone number. This is required if email is not present.'),
          ),
        }),
      ),
      v.metadata({ examples: [{ country: 'US', phone_number: '3108147982' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
