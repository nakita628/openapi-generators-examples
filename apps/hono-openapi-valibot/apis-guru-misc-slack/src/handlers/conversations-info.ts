import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const conversationsInfoHandler = new Hono().get(
  '/conversations.info',
  describeRoute({
    description: 'Retrieve information about a conversation.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.info',
    },
    operationId: 'conversations_info',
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
                    parent_conversation: null,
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
              v.pipe(
                v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
                v.description('Schema for successful response conversations.info'),
              ),
            ),
          },
        },
        description:
          'Typical success response for a public channel. (Also, a response from a private channel and a multi-party IM is very similar to this example.)',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'channel_not_found', ok: false } } },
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
                    'missing_scope',
                    'channel_not_found',
                    'team_added_to_org',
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
                  needed: v.optional(v.string()),
                  ok: DefsOkFalseSchema,
                  provided: v.optional(v.string()),
                }),
                v.description('Schema for error response from conversations.info method'),
              ),
            ),
          },
        },
        description: 'Typical error response when a channel cannot be found',
      },
    },
    security: [{ slackAuth: ['channels:read', 'groups:read', 'im:read', 'mpim:read'] }],
    tags: ['conversations'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        token: v.string(),
        channel: v.string(),
        include_locale: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        include_num_members: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
