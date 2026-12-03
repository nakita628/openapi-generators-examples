import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const conversationsKickHandler = new Hono().post(
  '/conversations.kick',
  describeRoute({
    description: 'Removes a user from a conversation.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.kick',
    },
    operationId: 'conversations_kick',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
                'Schema for successful response conversations.kick method',
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'cant_kick_self', ok: false } } },
            schema: resolver(
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
                  'method_not_supported_for_channel_type',
                  'missing_scope',
                  'channel_not_found',
                  'user_not_found',
                  'cant_kick_self',
                  'not_in_channel',
                  'cant_kick_from_general',
                  'restricted_action',
                  'not_authed',
                  'invalid_auth',
                  'account_inactive',
                  'user_is_bot',
                  'user_is_restricted',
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
              }).describe('Schema for error response conversations.kick method'),
            ),
          },
        },
        description: 'Typical error response when you attempt to kick yourself from a channel',
      },
    },
    security: [{ slackAuth: ['channels:write', 'groups:write', 'im:write', 'mpim:write'] }],
    tags: ['conversations'],
  }),
  validator('header', type({ 'token?': 'string' })),
  validator(
    'form',
    type({
      'channel?': type('string').describe('ID of conversation to remove user from.'),
      'user?': type('string').describe('User ID to be removed.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
