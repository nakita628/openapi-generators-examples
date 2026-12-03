import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const conversationsRepliesHandler = new Hono().get(
  '/conversations.replies',
  describeRoute({
    description: 'Retrieve a thread of messages posted to a conversation',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.replies',
    },
    operationId: 'conversations_replies',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  has_more: true,
                  messages: [
                    {
                      last_read: '1484678597.521003',
                      reply_count: 3,
                      subscribed: true,
                      text: 'island',
                      thread_ts: '1482960137.003543',
                      ts: '1482960137.003543',
                      type: 'message',
                      unread_count: 0,
                      user: 'U061F7AUR',
                    },
                    {
                      parent_user_id: 'U061F7AUR',
                      text: 'one island',
                      thread_ts: '1482960137.003543',
                      ts: '1483037603.017503',
                      type: 'message',
                      user: 'U061F7AUR',
                    },
                    {
                      parent_user_id: 'U061F7AUR',
                      text: 'two island',
                      thread_ts: '1482960137.003543',
                      ts: '1483051909.018632',
                      type: 'message',
                      user: 'U061F7AUR',
                    },
                    {
                      parent_user_id: 'U061F7AUR',
                      text: 'three for the land',
                      thread_ts: '1482960137.003543',
                      ts: '1483125339.020269',
                      type: 'message',
                      user: 'U061F7AUR',
                    },
                  ],
                  ok: true,
                  response_metadata: { next_cursor: 'bmV4dF90czoxNDg0Njc4MjkwNTE3MDkx' },
                },
              },
            },
            schema: resolver(
              type({
                'has_more?': 'boolean',
                messages: 'unknown[]',
                ok: DefsOkTrueSchema,
                '+': 'reject',
              }).describe('Schema for successful response from conversations.replies method'),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'thread_not_found', ok: false } } },
            schema: resolver(
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
                  'missing_scope',
                  'channel_not_found',
                  'thread_not_found',
                  'not_authed',
                  'invalid_auth',
                  'account_inactive',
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
                ),
                'needed?': 'string',
                ok: DefsOkFalseSchema,
                'provided?': 'string',
                '+': 'reject',
              }).describe('Schema for error response from conversations.replies method'),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['channels:history', 'groups:history', 'im:history', 'mpim:history'] }],
    tags: ['conversations'],
  }),
  validator(
    'query',
    type({
      'token?': 'string',
      'channel?': 'string',
      'ts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'latest?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'oldest?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'inclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
