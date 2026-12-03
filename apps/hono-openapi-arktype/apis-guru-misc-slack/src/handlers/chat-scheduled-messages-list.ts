import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                ok: DefsOkTrueSchema,
                response_metadata: type({ next_cursor: 'string', '+': 'reject' }),
                scheduled_messages: type(
                  type({
                    channel_id: DefsChannelIdSchema,
                    date_created: 'number.integer',
                    id: type('string').and(/^[Q][A-Z0-9]{8,}$/),
                    post_at: 'number.integer',
                    'text?': 'string',
                    '+': 'reject',
                  }),
                ).array(),
                '+': 'reject',
              }).describe('Schema for successful response from chat.scheduledMessages.list method'),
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
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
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
                ),
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response from chat.scheduledMessages.list method'),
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
    type({
      'channel?': 'string',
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
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    }),
  ),
  validator('header', type({ 'token?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
