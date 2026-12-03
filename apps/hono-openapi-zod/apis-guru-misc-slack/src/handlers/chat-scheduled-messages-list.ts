import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsChannelIdSchema, DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const chatScheduledMessagesListHandler = new Hono().get(
  '/chat.scheduledMessages.list',
  describeRoute({
    description: 'Returns a list of scheduled messages.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.scheduledMessages.list',
    },
    operationId: 'chat_scheduledMessages_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  response_metadata: { next_cursor: '' },
                  scheduled_messages: [
                    {
                      channel_id: 'C1H9RESGL',
                      date_created: 1551891734,
                      id: 1298393284,
                      post_at: 1551991428,
                      text: "Here's a message for you in the future",
                    },
                  ],
                },
              },
            },
            schema: resolver(
              z
                .strictObject({
                  ok: DefsOkTrueSchema,
                  response_metadata: z.strictObject({ next_cursor: z.string() }),
                  scheduled_messages: z.array(
                    z.strictObject({
                      channel_id: DefsChannelIdSchema,
                      date_created: z.int(),
                      id: z.string().regex(/^[Q][A-Z0-9]{8,}$/),
                      post_at: z.int(),
                      text: z.string().exactOptional(),
                    }),
                  ),
                })
                .meta({
                  description:
                    'Schema for successful response from chat.scheduledMessages.list method',
                }),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_channel', ok: false } } },
            schema: resolver(
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
                    'invalid_channel',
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
                  ]),
                  ok: DefsOkFalseSchema,
                })
                .meta({
                  description: 'Schema for error response from chat.scheduledMessages.list method',
                }),
            ),
          },
        },
        description: 'Typical error response if the channel passed is invalid',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['chat.scheduledMessages', 'chat'],
  }),
  validator(
    'query',
    z.object({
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  ),
  validator('header', z.object({ token: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
