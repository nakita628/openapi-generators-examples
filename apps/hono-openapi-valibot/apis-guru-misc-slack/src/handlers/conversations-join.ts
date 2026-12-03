import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.strictObject({
                  channel: ObjsConversationSchema,
                  ok: DefsOkTrueSchema,
                  response_metadata: v.optional(
                    v.partial(
                      v.object({
                        warnings: v.pipe(
                          v.array(v.string()),
                          v.minLength(1),
                          v.check((input) => new Set(input).size === input.length),
                        ),
                      }),
                    ),
                  ),
                  warning: v.optional(v.string()),
                }),
                v.description('Schema for successful response from conversations.join method'),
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
              v.pipe(
                v.strictObject({
                  callstack: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Note: PHP callstack is only visible in dev/qa'),
                    ),
                  ),
                  error: v.picklist([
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
                  needed: v.optional(v.string()),
                  ok: DefsOkFalseSchema,
                  provided: v.optional(v.string()),
                }),
                v.description('Schema for error response from conversations.join method'),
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
  validator('header', v.partial(v.object({ token: v.string() }))),
  validator(
    'form',
    v.partial(
      v.object({ channel: v.pipe(v.string(), v.description('ID of conversation to join')) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
