import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const phoneNumbersHandler = new Hono()
  .post(
    '/phone_numbers',
    sValidator(
      'json',
      v.object({
        user_id: v.pipe(v.string(), v.description('The ID representing the user')),
        phone_number: v.pipe(
          v.string(),
          v.description(
            'The new phone number. Must adhere to the E.164 standard for phone number format.',
          ),
        ),
        verified: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('When created, the phone number will be marked as verified.'),
          ),
        ),
        primary: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
            ),
          ),
        ),
        reserved_for_second_factor: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/:phone_number_id',
    sValidator('param', v.object({ phone_number_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone_numbers/:phone_number_id',
    sValidator('param', v.object({ phone_number_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/:phone_number_id',
    sValidator('param', v.object({ phone_number_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          verified: v.pipe(
            v.nullable(v.boolean()),
            v.description('The phone number will be marked as verified.'),
          ),
          primary: v.pipe(
            v.nullable(v.boolean()),
            v.description('Set this phone number as the primary phone number for the user.'),
          ),
          reserved_for_second_factor: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:phone_number_id/prepare_verification',
    sValidator('param', v.object({ phone_number_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:phone_number_id/attempt_verification',
    sValidator('param', v.object({ phone_number_id: v.string() })),
    sValidator(
      'json',
      v.strictObject({
        verification_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the verification to check, such as one returned by prepare_verification',
          ),
        ),
        code: v.pipe(
          v.string(),
          v.description('The verification code that was sent to the phone number'),
        ),
        honor_lockout: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
