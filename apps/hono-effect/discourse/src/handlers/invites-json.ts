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
      Schema.StructWithRest(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'required for email invites only',
              jsonSchemaExamples: ['not-a-user-yet@example.com'],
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
              description:
                'optional, if not supplied, the invite_expiry_days site\nsetting is used',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'email',
              'skip_email',
              'custom_message',
              'max_redemptions_allowed',
              'topic_id',
              'group_ids',
              'group_names',
              'expires_at',
            ].includes(key),
          ),
        ),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
