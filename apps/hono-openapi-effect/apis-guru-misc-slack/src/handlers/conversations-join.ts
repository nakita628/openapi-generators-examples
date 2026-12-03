import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const conversationsJoinHandler = new Hono().post(
  '/conversations.join',
  describeRoute({
    description: 'Joins an existing conversation.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.join',
    },
    operationId: 'conversations_join',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channel: {
                    created: 1449252889,
                    creator: 'U061F7AUR',
                    id: 'C061EG9SL',
                    is_archived: false,
                    is_channel: true,
                    is_ext_shared: false,
                    is_general: true,
                    is_group: false,
                    is_im: false,
                    is_member: true,
                    is_mpim: false,
                    is_org_shared: false,
                    is_pending_ext_shared: false,
                    is_private: false,
                    is_shared: false,
                    name: 'general',
                    name_normalized: 'general',
                    pending_shared: [],
                    previous_names: [],
                    purpose: { creator: '', last_set: 0, value: 'For widget discussion' },
                    topic: { creator: '', last_set: 0, value: 'Which widget do you worry about?' },
                    unlinked: 0,
                  },
                  ok: true,
                  response_metadata: { warnings: ['already_in_channel'] },
                  warning: 'already_in_channel',
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    channel: ObjsConversationSchema,
                    ok: DefsOkTrueSchema,
                    response_metadata: Schema.optionalKey(
                      Schema.Struct({
                        warnings: Schema.optionalKey(
                          Schema.Array(Schema.String).check(
                            Schema.isMinLength(1),
                            Schema.isUnique(),
                          ),
                        ),
                      }),
                    ),
                    warning: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['channel', 'ok', 'response_metadata', 'warning'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from conversations.join method',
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
            examples: { response: { value: { error: 'is_archived', ok: false } } },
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
                      'missing_scope',
                      'channel_not_found',
                      'is_archived',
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
                    description: 'Schema for error response from conversations.join method',
                  }),
              ),
            ),
          },
        },
        description: 'Typical error response if the conversation is archived and cannot be joined',
      },
    },
    security: [{ slackAuth: ['channels:write'] }],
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
          Schema.String.annotate({ description: 'ID of conversation to join' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
