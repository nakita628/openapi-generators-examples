import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const conversationsRenameHandler = new Hono().post(
  '/conversations.rename',
  describeRoute({
    description: 'Renames a conversation.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.rename',
    },
    operationId: 'conversations_rename',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channel: {
                    created: 1449252889,
                    creator: 'W012A3BCD',
                    id: 'C012AB3CD',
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
                    is_read_only: false,
                    is_shared: false,
                    last_read: '1502126650.228446',
                    locale: 'en-US',
                    name: 'general',
                    name_normalized: 'general',
                    num_members: 23,
                    pending_shared: [],
                    previous_names: ['specifics', 'abstractions', 'etc'],
                    purpose: {
                      creator: 'W012A3BCD',
                      last_set: 1449709364,
                      value: 'This part of the workspace is for fun. Make fun here.',
                    },
                    topic: {
                      creator: 'W012A3BCD',
                      last_set: 1449709364,
                      value: 'For public discussion of generalities',
                    },
                    unlinked: 0,
                  },
                  ok: true,
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['channel', 'ok'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from conversations.rename method',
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
            examples: { response: { value: { error: 'not_in_channel', ok: false } } },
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
                      'user_is_restricted',
                      'method_not_supported_for_channel_type',
                      'missing_scope',
                      'channel_not_found',
                      'not_in_channel',
                      'not_authorized',
                      'invalid_name',
                      'name_taken',
                      'invalid_name_required',
                      'invalid_name_punctuation',
                      'invalid_name_maxlength',
                      'invalid_name_specials',
                      'not_authed',
                      'invalid_auth',
                      'account_inactive',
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
                    description: 'Schema for error response from conversations.rename method',
                  }),
              ),
            ),
          },
        },
        description:
          'Typical error response when the calling user is not a member of the conversation',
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
          Schema.String.annotate({ description: 'ID of conversation to rename' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'New name for conversation.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
