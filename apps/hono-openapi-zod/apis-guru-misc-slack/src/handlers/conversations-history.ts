import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsMessageSchema } from '../components'

export const conversationsHistoryHandler = new Hono().get(
  '/conversations.history',
  describeRoute({
    description: "Fetches a conversation's history of messages and events.",
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.history',
    },
    operationId: 'conversations_history',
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
                      text: 'I find you punny and would like to smell your nose letter',
                      ts: '1512085950.000216',
                      type: 'message',
                      user: 'U012AB3CDE',
                    },
                    {
                      text: 'What, you want to smell my shoes better?',
                      ts: '1512104434.000490',
                      type: 'message',
                      user: 'U061F7AUR',
                    },
                  ],
                  ok: true,
                  pin_count: 0,
                  response_metadata: { next_cursor: 'bmV4dF90czoxNTEyMDg1ODYxMDAwNTQz' },
                },
              },
            },
            schema: resolver(
              z
                .strictObject({
                  channel_actions_count: z.int(),
                  channel_actions_ts: z.any(),
                  has_more: z.boolean(),
                  messages: z
                    .array(ObjsMessageSchema)
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  ok: DefsOkTrueSchema,
                  pin_count: z.int(),
                })
                .meta({
                  description: 'Schema for successful response from conversations.history method',
                }),
            ),
          },
        },
        description: "Typical success response containing a channel's messages",
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'channel_not_found', ok: false } } },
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
                    'invalid_ts_latest',
                    'invalid_ts_oldest',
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
                  needed: z.string().exactOptional(),
                  ok: DefsOkFalseSchema,
                  provided: z.string().exactOptional(),
                })
                .meta({
                  description: 'Schema for error response from conversations.history method',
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
