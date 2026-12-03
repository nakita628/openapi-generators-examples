import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.strictObject({
                  has_more: v.optional(v.boolean()),
                  messages: v.array(v.any()),
                  ok: DefsOkTrueSchema,
                }),
                v.description('Schema for successful response from conversations.replies method'),
              ),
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
                  ]),
                  needed: v.optional(v.string()),
                  ok: DefsOkFalseSchema,
                  provided: v.optional(v.string()),
                }),
                v.description('Schema for error response from conversations.replies method'),
              ),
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
    v.partial(
      v.object({
        token: v.string(),
        channel: v.string(),
        ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        latest: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        oldest: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        inclusive: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cursor: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
