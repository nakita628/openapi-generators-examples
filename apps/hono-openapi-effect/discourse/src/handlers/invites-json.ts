import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const invitesJsonHandler = new Hono().post(
  '/invites.json',
  describeRoute({
    summary: 'Create an invite',
    tags: ['Invites'],
    operationId: 'createInvite',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [42] }),
                    invite_key: Schema.String,
                    link: Schema.String.annotate({
                      jsonSchemaExamples: [
                        'http://example.com/invites/9045fd767efe201ca60c6658bcf14158',
                      ],
                    }),
                    description: Schema.NullOr(Schema.String),
                    email: Schema.String.annotate({
                      jsonSchemaExamples: ['not-a-user-yet@example.com'],
                    }),
                    domain: Schema.NullOr(Schema.String),
                    emailed: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    can_delete_invite: Schema.Boolean,
                    custom_message: Schema.NullOr(Schema.String).annotate({
                      jsonSchemaExamples: ['Hello world!'],
                    }),
                    created_at: Schema.String.annotate({
                      jsonSchemaExamples: ['2021-01-01T12:00:00.000Z'],
                    }),
                    updated_at: Schema.String.annotate({
                      jsonSchemaExamples: ['2021-01-01T12:00:00.000Z'],
                    }),
                    expires_at: Schema.String.annotate({
                      jsonSchemaExamples: ['2021-02-01T12:00:00.000Z'],
                    }),
                    expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    grants_admin: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    grants_moderator: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    topics: Schema.Array(Schema.Struct({})).annotate({ jsonSchemaExamples: [[]] }),
                    groups: Schema.Array(Schema.Struct({})).annotate({ jsonSchemaExamples: [[]] }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'invite_key',
                        'link',
                        'description',
                        'email',
                        'domain',
                        'emailed',
                        'can_delete_invite',
                        'custom_message',
                        'created_at',
                        'updated_at',
                        'expires_at',
                        'expired',
                        'grants_admin',
                        'grants_moderator',
                        'topics',
                        'groups',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
    ),
  ),
  validator(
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
