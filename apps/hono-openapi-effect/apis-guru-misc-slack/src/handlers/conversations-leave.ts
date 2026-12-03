import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const conversationsLeaveHandler = new Hono().post(
  '/conversations.leave',
  describeRoute({
    description: 'Leaves a conversation.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.leave',
    },
    operationId: 'conversations_leave',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    not_in_channel: Schema.optionalKey(Schema.Literal(true)),
                    ok: DefsOkTrueSchema,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['not_in_channel', 'ok'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from conversations.leave method',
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
            examples: { response: { value: { error: 'cant_leave_general', ok: false } } },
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
                      'method_not_supported_for_channel_type',
                      'last_member',
                      'missing_scope',
                      'channel_not_found',
                      'is_archived',
                      'cant_leave_general',
                      'not_authed',
                      'invalid_auth',
                      'account_inactive',
                      'user_is_bot',
                      'user_is_restricted',
                      'user_is_ultra_restricted',
                      'invalid_arg_name',
                      'invalid_array_arg',
                      'invalid_charset',
                      'invalid_form_data',
                      'invalid_post_type',
                      'missing_post_type',
                      'invalid_json',
                      'json_not_object',
                      'request_timeout',
                      'upgrade_required',
                      'team_added_to_org',
                      'missing_charset',
                      'superfluous_charset',
                    ]),
                    needed: Schema.optionalKey(Schema.String),
                    ok: DefsOkFalseSchema,
                    provided: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['callstack', 'error', 'needed', 'ok', 'provided'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Schema for error response from conversations.leave method',
                  }),
              ),
            ),
          },
        },
        description:
          'Typical error response when attempting to leave a workspace\'s "general" channel',
      },
    },
    security: [{ slackAuth: ['channels:write', 'groups:write', 'im:write', 'mpim:write'] }],
    tags: ['conversations'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.optionalKey(
          Schema.String.annotate({ description: 'Conversation to leave' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
