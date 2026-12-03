import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .strictObject({
                  has_more: z.boolean().exactOptional(),
                  messages: z.array(z.any()),
                  ok: DefsOkTrueSchema,
                })
                .meta({
                  description: 'Schema for successful response from conversations.replies method',
                }),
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
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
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
                  needed: z.string().exactOptional(),
                  ok: DefsOkFalseSchema,
                  provided: z.string().exactOptional(),
                })
                .meta({
                  description: 'Schema for error response from conversations.replies method',
                }),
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
    z.object({
      token: z.string().exactOptional(),
      channel: z.string().exactOptional(),
      ts: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      latest: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      oldest: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      inclusive: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
