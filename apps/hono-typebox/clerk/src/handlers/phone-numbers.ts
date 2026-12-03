import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const phoneNumbersHandler = new Hono()
  .post(
    '/phone_numbers',
    tbValidator(
      'json',
      Type.Object({
        user_id: Type.String({ description: 'The ID representing the user' }),
        phone_number: Type.String({
          description:
            'The new phone number. Must adhere to the E.164 standard for phone number format.',
        }),
        verified: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'When created, the phone number will be marked as verified.',
            }),
            Type.Null(),
          ]),
        ),
        primary: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
            }),
            Type.Null(),
          ]),
        ),
        reserved_for_second_factor: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/:phone_number_id',
    tbValidator('param', Type.Object({ phone_number_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone_numbers/:phone_number_id',
    tbValidator('param', Type.Object({ phone_number_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/:phone_number_id',
    tbValidator('param', Type.Object({ phone_number_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        verified: Type.Optional(
          Type.Union([
            Type.Boolean({ description: 'The phone number will be marked as verified.' }),
            Type.Null(),
          ]),
        ),
        primary: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Set this phone number as the primary phone number for the user.',
            }),
            Type.Null(),
          ]),
        ),
        reserved_for_second_factor: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:phone_number_id/prepare_verification',
    tbValidator('param', Type.Object({ phone_number_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:phone_number_id/attempt_verification',
    tbValidator('param', Type.Object({ phone_number_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          verification_id: Type.String({
            description:
              'The ID of the verification to check, such as one returned by prepare_verification',
          }),
          code: Type.String({
            description: 'The verification code that was sent to the phone number',
          }),
          honor_lockout: Type.Optional(
            Type.Boolean({
              description:
                "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
              default: false,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
