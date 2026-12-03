import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const chatUnfurlHandler = new Hono().post(
  '/chat.unfurl',
  describeRoute({
    description: 'Provide custom unfurl behavior for user-posted URLs',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.unfurl',
    },
    operationId: 'chat_unfurl',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ])
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['ok'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from chat.unfurl method',
                  }),
              ),
            ),
          },
        },
        description: 'Typical, minimal success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'cannot_unfurl_url', ok: false } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    callstack: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Note: PHP callstack is only visible in dev/qa',
                      }),
                    ),
                    error: Schema.Literals([
                      'cannot_unfurl_url',
                      'cannot_find_service',
                      'missing_unfurls',
                      'cannot_prompt',
                      'not_authed',
                      'invalid_auth',
                      'account_inactive',
                      'token_revoked',
                      'no_permission',
                      'org_login_required',
                      'user_is_bot',
                      'invalid_arg_name',
                      'invalid_array_arg',
                      'invalid_charset',
                      'invalid_form_data',
                      'invalid_post_type',
                      'missing_post_type',
                      'team_added_to_org',
                      'invalid_json',
                      'json_not_object',
                      'request_timeout',
                      'upgrade_required',
                      'fatal_error',
                    ]),
                    ok: DefsOkFalseSchema,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['callstack', 'error', 'ok'].includes(key)),
                    ),
                  )
                  .annotate({ description: 'Schema for error response from chat.unfurl method' }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['links:write'] }],
    tags: ['chat'],
  }),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.String.annotate({ description: 'Channel ID of the message' }),
        ts: Schema.String.annotate({
          description: 'Timestamp of the message to add unfurl behavior to.',
        }),
        unfurls: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'URL-encoded JSON map with keys set to URLs featured in the the message, pointing to their unfurl blocks or message attachments.',
          }),
        ),
        user_auth_message: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Provide a simply-formatted string to send as an ephemeral message to the user as invitation to authenticate further and enable full unfurling behavior',
          }),
        ),
        user_auth_required: Schema.optionalKey(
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
                'Set to `true` or `1` to indicate the user must install your Slack app to trigger unfurls for this domain',
            }),
        ),
        user_auth_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Send users to this custom URL where they will complete authentication in your app to fully trigger unfurling. Value should be properly URL-encoded.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
