import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const emailAddressesHandler = new Hono()
  .post(
    '/email_addresses',
    sValidator(
      'json',
      type({
        user_id: type('string').describe('The ID representing the user'),
        email_address: type('string').describe(
          'The new email address. Must adhere to the RFC 5322 specification for email address format.',
        ),
        'verified?': type('boolean | null').describe(
          'When created, the email address will be marked as verified.',
        ),
        'primary?': type('boolean | null').describe(
          'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
        ),
        'notify_primary_email_address_changed?': type('boolean | null').describe(
          "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email_addresses/:email_address_id',
    sValidator('param', type({ email_address_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email_addresses/:email_address_id',
    sValidator('param', type({ email_address_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/email_addresses/:email_address_id',
    sValidator('param', type({ email_address_id: 'string' })),
    sValidator(
      'json',
      type({
        'verified?': type('boolean | null').describe(
          'The email address will be marked as verified.',
        ),
        'primary?': type('boolean | null').describe(
          'Set this email address as the primary email address for the user.',
        ),
        'notify_primary_email_address_changed?': type('boolean | null').describe(
          "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email_addresses/:email_address_id/prepare_verification',
    sValidator('param', type({ email_address_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email_addresses/:email_address_id/attempt_verification',
    sValidator('param', type({ email_address_id: 'string' })),
    sValidator(
      'json',
      type({
        verification_id: type('string').describe(
          'The ID of the verification to check, such as one returned by prepare_verification',
        ),
        code: type('string').describe('The verification code that was sent to the email address'),
        'honor_lockout?': type('boolean').describe(
          "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
