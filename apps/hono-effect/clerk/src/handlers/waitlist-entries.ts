import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const waitlistEntriesHandler = new Hono()
  .get(
    '/waitlist_entries',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          query: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'invited', 'completed', 'rejected']),
          ),
          order_by: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('-created_at')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address: Schema.String.annotate({
            description: 'The email address to add to the waitlist',
          }),
          notify: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({
              description:
                'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/waitlist_entries/:waitlist_entry_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ waitlist_entry_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries/:waitlist_entry_id/invite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ waitlist_entry_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_existing: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries/:waitlist_entry_id/reject',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ waitlist_entry_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
