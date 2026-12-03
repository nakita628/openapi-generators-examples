import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const organizationInvitationsHandler = new Hono().get(
  '/organization_invitations',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-created_at'))),
        status: Schema.optionalKey(Schema.Literals(['pending', 'accepted', 'revoked', 'expired'])),
        query: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
