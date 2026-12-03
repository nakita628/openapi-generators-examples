import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const invitesJsonHandler = new Hono().post(
  '/invites.json',
  describeRoute({
    operationId: 'createInvite',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  created_at: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01T12:00:00.000Z'] }),
                  ),
                  custom_message: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Hello world!'] }),
                  ),
                  email: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['not-a-user-yet@example.com'] }),
                  ),
                  emailed: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                  ),
                  expired: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                  ),
                  expires_at: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2021-02-01T12:00:00.000Z'] }),
                  ),
                  groups: Schema.optionalKey(
                    Schema.Array(Schema.Unknown).annotate({ jsonSchemaExamples: [[]] }),
                  ),
                  id: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [42] }),
                  ),
                  link: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'http://example.com/invites/9045fd767efe201ca60c6658bcf14158',
                      ],
                    }),
                  ),
                  topics: Schema.optionalKey(
                    Schema.Array(Schema.Unknown).annotate({ jsonSchemaExamples: [[]] }),
                  ),
                  updated_at: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01T12:00:00.000Z'] }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'success response',
      },
    },
    summary: 'Create an invite',
    tags: ['Invites'],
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
