import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const invitesHandler = new Hono().post(
  '/invites/create-multiple.json',
  describeRoute({
    summary: 'Create multiple invites',
    tags: ['Invites'],
    operationId: 'createMultipleInvites',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  num_successfully_created_invitations: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [42] }),
                  ),
                  num_failed_invitations: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [42] }),
                  ),
                  failed_invitations: Schema.optionalKey(
                    Schema.Array(Schema.Unknown).annotate({ jsonSchemaExamples: [[]] }),
                  ),
                  successful_invitations: Schema.optionalKey(
                    Schema.Array(Schema.Unknown).annotate({
                      jsonSchemaExamples: [
                        [
                          {
                            id: 42,
                            link: 'http://example.com/invites/9045fd767efe201ca60c6658bcf14158',
                            email: 'not-a-user-yet-1@example.com',
                            emailed: true,
                            custom_message: 'Hello world!',
                            topics: [],
                            groups: [],
                            created_at: '2021-01-01T12:00:00.000Z',
                            updated_at: '2021-01-01T12:00:00.000Z',
                            expires_at: '2021-02-01T12:00:00.000Z',
                            expired: false,
                          },
                          {
                            id: 42,
                            link: 'http://example.com/invites/c6658bcf141589045fd767efe201ca60',
                            email: 'not-a-user-yet-2@example.com',
                            emailed: true,
                            custom_message: 'Hello world!',
                            topics: [],
                            groups: [],
                            created_at: '2021-01-01T12:00:00.000Z',
                            updated_at: '2021-01-01T12:00:00.000Z',
                            expires_at: '2021-02-01T12:00:00.000Z',
                            expired: false,
                          },
                        ],
                      ],
                    }),
                  ),
                }),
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
