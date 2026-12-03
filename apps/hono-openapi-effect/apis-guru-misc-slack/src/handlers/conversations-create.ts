import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const conversationsCreateHandler = new Hono().post(
  '/conversations.create',
  describeRoute({
    description: 'Initiates a public or private channel-based conversation',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.create',
    },
    operationId: 'conversations_create',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channel: {
                    created: 1504554479,
                    creator: 'U0123456',
                    id: 'C0EAQDV4Z',
                    is_archived: false,
                    is_channel: true,
                    is_ext_shared: false,
                    is_general: false,
                    is_group: false,
                    is_im: false,
                    is_member: true,
                    is_mpim: false,
                    is_org_shared: false,
                    is_pending_ext_shared: false,
                    is_private: false,
                    is_shared: false,
                    last_read: '0000000000.000000',
                    latest: null,
                    name: 'endeavor',
                    name_normalized: 'endeavor',
                    pending_shared: [],
                    previous_names: [],
                    priority: 0,
                    purpose: { creator: '', last_set: 0, value: '' },
                    topic: { creator: '', last_set: 0, value: '' },
                    unlinked: 0,
                    unread_count: 0,
                    unread_count_display: 0,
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
                    description: 'Schema for successful response conversations.create method',
                  }),
              ),
            ),
          },
        },
        description:
          'If successful, the command returns a rather stark [conversation object](/types/conversation)',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'name_taken', ok: false } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    callstack: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Note: PHP callstack is only visible in dev/qa',
                      }),
                    ),
                    detail: Schema.optionalKey(Schema.String),
                    error: Schema.Literals([
                      'method_not_supported_for_channel_type',
                      'missing_scope',
                      'name_taken',
                      'restricted_action',
                      'no_channel',
                      'invalid_name_required',
                      'invalid_name_punctuation',
                      'invalid_name_maxlength',
                      'invalid_name_specials',
                      'invalid_name',
                      'not_authed',
                      'invalid_auth',
                      'account_inactive',
                      'user_is_bot',
                      'user_is_restricted',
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
                        ['callstack', 'detail', 'error', 'needed', 'ok', 'provided'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Schema for error response from conversations.create method',
                  }),
              ),
            ),
          },
        },
        description: 'Typical error response when name already in use',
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
        is_private: Schema.optionalKey(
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
            .annotate({ description: 'Create a private channel instead of a public one' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of the public or private channel to create',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
