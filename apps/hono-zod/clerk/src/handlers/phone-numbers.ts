import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const phoneNumbersHandler = new Hono()
  .post(
    '/phone_numbers',
    sValidator(
      'json',
      z.object({
        user_id: z.string().meta({ description: 'The ID representing the user' }),
        phone_number: z
          .string()
          .meta({
            description:
              'The new phone number. Must adhere to the E.164 standard for phone number format.',
          }),
        verified: z
          .boolean()
          .nullable()
          .meta({ description: 'When created, the phone number will be marked as verified.' })
          .exactOptional(),
        primary: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
          })
          .exactOptional(),
        reserved_for_second_factor: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/:phone_number_id',
    sValidator('param', z.object({ phone_number_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone_numbers/:phone_number_id',
    sValidator('param', z.object({ phone_number_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/:phone_number_id',
    sValidator('param', z.object({ phone_number_id: z.string() })),
    sValidator(
      'json',
      z.object({
        verified: z
          .boolean()
          .nullable()
          .meta({ description: 'The phone number will be marked as verified.' })
          .exactOptional(),
        primary: z
          .boolean()
          .nullable()
          .meta({ description: 'Set this phone number as the primary phone number for the user.' })
          .exactOptional(),
        reserved_for_second_factor: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:phone_number_id/prepare_verification',
    sValidator('param', z.object({ phone_number_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:phone_number_id/attempt_verification',
    sValidator('param', z.object({ phone_number_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        verification_id: z
          .string()
          .meta({
            description:
              'The ID of the verification to check, such as one returned by prepare_verification',
          }),
        code: z
          .string()
          .meta({ description: 'The verification code that was sent to the phone number' }),
        honor_lockout: z
          .boolean()
          .default(false)
          .meta({
            description:
              "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
