import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const emailAddressesHandler = new Hono()
  .post(
    '/email_addresses',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ description: 'The ID representing the user' }),
          email_address: Schema.String.annotate({
            description:
              'The new email address. Must adhere to the RFC 5322 specification for email address format.',
          }),
          verified: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'When created, the email address will be marked as verified.',
            }),
          ),
          primary: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
            }),
          ),
          notify_primary_email_address_changed: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email_addresses/:email_address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email_addresses/:email_address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/email_addresses/:email_address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verified: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'The email address will be marked as verified.',
            }),
          ),
          primary: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Set this email address as the primary email address for the user.',
            }),
          ),
          notify_primary_email_address_changed: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email_addresses/:email_address_id/prepare_verification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email_addresses/:email_address_id/attempt_verification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.String })),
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
              description: 'The verification code that was sent to the email address',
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
