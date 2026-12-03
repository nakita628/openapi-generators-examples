import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const conversationsMarkHandler = new Hono().post(
  '/conversations.mark',
  describeRoute({
    description: 'Sets the read cursor in a channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.mark',
    },
    operationId: 'conversations_mark',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
                'Schema for successful response conversations.mark method',
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
                  'method_not_supported_for_channel_type',
                  'missing_scope',
                  'channel_not_found',
                  'invalid_timestamp',
                  'not_in_channel',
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
                  'not_allowed_token_type',
                ),
                'needed?': 'string',
                ok: DefsOkFalseSchema,
                'provided?': 'string',
                '+': 'reject',
              }).describe('Schema for error response from conversations.mark method'),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['channels:write', 'groups:write', 'im:write', 'mpim:write'] }],
    tags: ['conversations'],
  }),
  validator('header', type({ 'token?': 'string' })),
  validator(
    'form',
    type({
      'channel?': type('string').describe('Channel or conversation to set the read cursor for.'),
      'ts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'Unique identifier of message you want marked as most recently seen in this conversation.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
