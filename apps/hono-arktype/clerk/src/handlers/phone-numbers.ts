import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const phoneNumbersHandler = new Hono()
  .post(
    '/phone_numbers',
    sValidator(
      'json',
      type({
        user_id: type('string').describe('The ID representing the user'),
        phone_number: type('string').describe(
          'The new phone number. Must adhere to the E.164 standard for phone number format.',
        ),
        'verified?': type('boolean | null').describe(
          'When created, the phone number will be marked as verified.',
        ),
        'primary?': type('boolean | null').describe(
          'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
        ),
        'reserved_for_second_factor?': type('boolean | null').describe(
          'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/:phone_number_id',
    sValidator('param', type({ phone_number_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone_numbers/:phone_number_id',
    sValidator('param', type({ phone_number_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/:phone_number_id',
    sValidator('param', type({ phone_number_id: 'string' })),
    sValidator(
      'json',
      type({
        'verified?': type('boolean | null').describe(
          'The phone number will be marked as verified.',
        ),
        'primary?': type('boolean | null').describe(
          'Set this phone number as the primary phone number for the user.',
        ),
        'reserved_for_second_factor?': type('boolean | null').describe(
          'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:phone_number_id/prepare_verification',
    sValidator('param', type({ phone_number_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:phone_number_id/attempt_verification',
    sValidator('param', type({ phone_number_id: 'string' })),
    sValidator(
      'json',
      type({
        verification_id: type('string').describe(
          'The ID of the verification to check, such as one returned by prepare_verification',
        ),
        code: type('string').describe('The verification code that was sent to the phone number'),
        'honor_lockout?': type('boolean').describe(
          "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
