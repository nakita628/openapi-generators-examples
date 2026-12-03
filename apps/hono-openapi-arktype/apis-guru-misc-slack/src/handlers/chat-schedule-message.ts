import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DefsBotIdSchema,
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
  ObjsBotProfileSchema,
} from '../components'

export const chatScheduleMessageHandler = new Hono().post(
  '/chat.scheduleMessage',
  describeRoute({
    description: 'Schedules a message to be sent to a channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.scheduleMessage',
    },
    operationId: 'chat_scheduleMessage',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channel: 'C1H9RESGL',
                  message: {
                    attachments: [
                      {
                        fallback: "This is an attachment's fallback",
                        id: 1,
                        text: 'This is an attachment',
                      },
                    ],
                    bot_id: 'B19LU7CSY',
                    subtype: 'bot_message',
                    text: "Here's a message for you in the future",
                    type: 'delayed_message',
                    username: 'ecto1',
                  },
                  ok: true,
                  post_at: '1562180400',
                  scheduled_message_id: 'Q1298393284',
                },
              },
            },
            schema: resolver(
              type({
                channel: DefsChannelSchema,
                message: type({
                  bot_id: DefsBotIdSchema,
                  'bot_profile?': ObjsBotProfileSchema,
                  team: DefsTeamSchema,
                  text: 'string',
                  type: 'string',
                  user: DefsUserIdSchema,
                  'username?': 'string',
                  '+': 'reject',
                }),
                ok: DefsOkTrueSchema,
                post_at: 'number.integer',
                scheduled_message_id: type('string').and(/^[Q][A-Z0-9]{8,}$/),
                '+': 'reject',
              }).describe('Schema for successful response of chat.scheduleMessage method'),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'time_in_past', ok: false } } },
            schema: resolver(
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
                  'invalid_time',
                  'time_in_past',
                  'time_too_far',
                  'channel_not_found',
                  'not_in_channel',
                  'is_archived',
                  'msg_too_long',
                  'no_text',
                  'restricted_action',
                  'restricted_action_read_only_channel',
                  'restricted_action_thread_only_channel',
                  'restricted_action_non_threadable_channel',
                  'too_many_attachments',
                  'rate_limited',
                  'not_authed',
                  'invalid_auth',
                  'account_inactive',
                  'token_revoked',
                  'no_permission',
                  'org_login_required',
                  'ekm_access_denied',
                  'missing_scope',
                  'invalid_arguments',
                  'invalid_arg_name',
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
                ),
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response chat.scheduleMessage method'),
            ),
          },
        },
        description:
          'Typical error response if the `post_at` is invalid (ex. in the past or too far into the future)',
      },
    },
    security: [{ slackAuth: ['chat:write:user', 'chat:write:bot'] }],
    tags: ['chat'],
  }),
  validator('header', type({ 'token?': 'string' })),
  validator(
    'form',
    type({
      'as_user?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [chat.postMessage](chat.postMessage#authorship).',
        ),
      'attachments?': type('string').describe(
        'A JSON-based array of structured attachments, presented as a URL-encoded string.',
      ),
      'blocks?': type('string').describe(
        'A JSON-based array of structured blocks, presented as a URL-encoded string.',
      ),
      'channel?': type('string').describe(
        'Channel, private group, or DM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
      ),
      'link_names?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Find and link channel names and usernames.'),
      'parse?': type('string').describe(
        'Change how messages are treated. Defaults to `none`. See [chat.postMessage](chat.postMessage#formatting).',
      ),
      'post_at?': type('string').describe(
        'Unix EPOCH timestamp of time in future to send the message.',
      ),
      'reply_broadcast?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
        ),
      'text?': type('string').describe(
        'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
      ),
      'thread_ts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
        ),
      'unfurl_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass true to enable unfurling of primarily text-based content.'),
      'unfurl_media?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass false to disable unfurling of media content.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
