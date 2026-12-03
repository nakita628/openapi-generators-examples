import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsConversationSchema,
} from '../components'

export const conversationsInviteHandler = new Hono().post(
  '/conversations.invite',
  describeRoute({
    description: 'Invites users to a channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.invite',
    },
    operationId: 'conversations_invite',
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
              z
                .strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema })
                .meta({
                  description: 'Schema for successful response from conversations.invite method',
                }),
            ),
          },
        },
        description: 'Typical success response when an invitation is extended',
      },
      default: {
        content: {
          'application/json': {
            examples: {
              response: { value: { error: 'method_not_supported_for_channel_type', ok: false } },
            },
            schema: resolver(
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z
                    .enum([
                      'method_not_supported_for_channel_type',
                      'missing_scope',
                      'channel_not_found',
                      'user_not_found',
                      'no_user',
                      'cant_invite_self',
                      'not_in_channel',
                      'already_in_channel',
                      'is_archived',
                      'cant_invite',
                      'too_many_users',
                      'ura_max_channels',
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
                    ])
                    .exactOptional(),
                  errors: z
                    .array(
                      z.strictObject({
                        error: z.enum([
                          'method_not_supported_for_channel_type',
                          'missing_scope',
                          'channel_not_found',
                          'user_not_found',
                          'no_user',
                          'cant_invite_self',
                          'not_in_channel',
                          'already_in_channel',
                          'is_archived',
                          'cant_invite',
                          'too_many_users',
                          'ura_max_channels',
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
                        ok: DefsOkFalseSchema,
                        user: DefsUserIdSchema.exactOptional(),
                      }),
                    )
                    .min(1)
                    .refine((val) => new Set(val).size === val.length)
                    .exactOptional(),
                  needed: z.string().exactOptional(),
                  ok: DefsOkFalseSchema,
                  provided: z.string().exactOptional(),
                })
                .meta({
                  description: 'Schema for error response from conversations.invite method',
                }),
            ),
          },
        },
        description:
          'Typical error response when an invite is attempted on a conversation type that does not support it',
      },
    },
    security: [{ slackAuth: ['channels:write', 'groups:write', 'im:write', 'mpim:write'] }],
    tags: ['conversations'],
  }),
  validator('header', z.object({ token: z.string().exactOptional() })),
  validator(
    'form',
    z.object({
      channel: z
        .string()
        .meta({ description: 'The ID of the public or private channel to invite user(s) to.' })
        .exactOptional(),
      users: z
        .string()
        .meta({
          description: 'A comma separated list of user IDs. Up to 1000 users may be listed.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
