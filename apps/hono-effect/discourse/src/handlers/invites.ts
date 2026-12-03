import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const invitesHandler = new Hono().post(
  '/invites/create-multiple.json',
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
        email: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'pass 1 email per invite to be generated. other properties\nwill be shared by each invite.',
            jsonSchemaExamples: [['not-a-user-yet-1@example.com', 'not-a-user-yet-2@example.com']],
          }),
        ),
        skip_email: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        custom_message: Schema.optionalKey(
          Schema.String.annotate({ description: 'optional, for email invites' }),
        ),
        max_redemptions_allowed: Schema.Number.check(Schema.isInt())
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({ description: 'optional, for link invites', jsonSchemaExamples: [5] }),
        topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        group_ids: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
            jsonSchemaExamples: ['42,43'],
          }),
        ),
        group_names: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
            jsonSchemaExamples: ['foo,bar'],
          }),
        ),
        expires_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
