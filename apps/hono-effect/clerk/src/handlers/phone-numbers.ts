import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const phoneNumbersHandler = new Hono()
  .post(
    '/phone_numbers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ description: 'The ID representing the user' }),
          phone_number: Schema.String.annotate({
            description:
              'The new phone number. Must adhere to the E.164 standard for phone number format.',
          }),
          verified: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'When created, the phone number will be marked as verified.',
            }),
          ),
          primary: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
            }),
          ),
          reserved_for_second_factor: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/:phone_number_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone_numbers/:phone_number_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/:phone_number_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verified: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'The phone number will be marked as verified.',
            }),
          ),
          primary: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Set this phone number as the primary phone number for the user.',
            }),
          ),
          reserved_for_second_factor: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:phone_number_id/prepare_verification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:phone_number_id/attempt_verification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            verification_id: Schema.String.annotate({
              description:
                'The ID of the verification to check, such as one returned by prepare_verification',
            }),
            code: Schema.String.annotate({
              description: 'The verification code that was sent to the phone number',
            }),
            honor_lockout: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['verification_id', 'code', 'honor_lockout'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
