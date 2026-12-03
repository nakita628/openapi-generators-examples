import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                channel_actions_count: 'number.integer',
                channel_actions_ts: 'unknown',
                has_more: 'boolean',
                messages: type(type(ObjsMessageSchema).array())
                  .and(type('unknown[] >= 1'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                ok: DefsOkTrueSchema,
                pin_count: 'number.integer',
                '+': 'reject',
              }).describe('Schema for successful response from conversations.history method'),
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
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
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
                ),
                'needed?': 'string',
                ok: DefsOkFalseSchema,
                'provided?': 'string',
                '+': 'reject',
              }).describe('Schema for error response from conversations.history method'),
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
