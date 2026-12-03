import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const invitesJsonHandler = new Hono().post(
  '/invites.json',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        custom_message: Schema.optionalKey(
          Schema.String.annotate({ description: 'optional, for email invites' }),
        ),
        email: Schema.optionalKey(
          Schema.String.annotate({
            description: 'required for email invites only',
            jsonSchemaExamples: ['not-a-user-yet@example.com'],
          }),
        ),
        expires_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
          }),
        ),
        group_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'optional, either this or `group_names`',
          }),
        ),
        group_names: Schema.optionalKey(
          Schema.String.annotate({ description: 'optional, either this or `group_id`' }),
        ),
        max_redemptions_allowed: Schema.Number.check(Schema.isInt())
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({ description: 'optional, for link invites', jsonSchemaExamples: [5] }),
        skip_email: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
