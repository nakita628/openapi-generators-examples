import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminUsersInviteHandler = new Hono().post(
  '/admin.users.invite',
  describeRoute({
    description: 'Invite a user to a workspace.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.users.invite',
    },
    operationId: 'admin_users_invite',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                }),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkFalseSchema }).annotate({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.users:write'] }],
    tags: ['admin.users', 'admin'],
  }),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel_ids: Schema.String.annotate({
          description:
            'A comma-separated list of `channel_id`s for this user to join. At least one channel is required.',
        }),
        custom_message: Schema.optionalKey(
          Schema.String.annotate({
            description: 'An optional message to send to the user in the invite email.',
          }),
        ),
        email: Schema.String.annotate({
          description: 'The email address of the person to invite.',
        }),
        guest_expiration_ts: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Timestamp when guest account should be disabled. Only include this timestamp if you are inviting a guest user and you want their account to expire on a certain date.',
          }),
        ),
        is_restricted: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Is this user a multi-channel guest user? (default: false)' }),
        ),
        is_ultra_restricted: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'Is this user a single channel guest user? (default: false)',
            }),
        ),
        real_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Full name of the user.' }),
        ),
        resend: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Allow this invite to be resent in the future if a user has not signed up yet. (default: false)',
            }),
        ),
        team_id: Schema.String.annotate({ description: 'The ID (`T1234`) of the workspace.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
