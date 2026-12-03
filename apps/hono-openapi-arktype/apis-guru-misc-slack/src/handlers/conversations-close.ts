import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const conversationsCloseHandler = new Hono().post(
  '/conversations.close',
  describeRoute({
    description: 'Closes a direct message or multi-person direct message.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.close',
    },
    operationId: 'conversations_close',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({
                'already_closed?': 'boolean',
                'no_op?': 'boolean',
                ok: DefsOkTrueSchema,
                '+': 'reject',
              }).describe('Schema for successful response conversations.close method'),
            ),
          },
        },
        description: 'Typical success response',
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
                  'method_not_supported_for_channel_type',
                  'channel_not_found',
                  'user_does_not_own_channel',
                  'missing_scope',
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
              }).describe('Schema for error response from conversations.close method'),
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
  validator('form', type({ 'channel?': type('string').describe('Conversation to close.') })),
  (c) => { throw new Error('Not implemented') },
)
