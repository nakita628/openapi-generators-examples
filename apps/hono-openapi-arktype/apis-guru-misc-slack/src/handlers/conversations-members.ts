import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsUserIdSchema } from '../components'

export const conversationsMembersHandler = new Hono().get(
  '/conversations.members',
  describeRoute({
    description: 'Retrieve members of a conversation.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.members',
    },
    operationId: 'conversations_members',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  members: ['U023BECGF', 'U061F7AUR', 'W012A3CDE'],
                  ok: true,
                  response_metadata: { next_cursor: 'e3VzZXJfaWQ6IFcxMjM0NTY3fQ==' },
                },
              },
            },
            schema: resolver(
              type({
                members: type(type(DefsUserIdSchema).array())
                  .and(type('unknown[] >= 1'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                ok: DefsOkTrueSchema,
                response_metadata: type({ next_cursor: 'string', '+': 'reject' }),
                '+': 'reject',
              }).describe('Schema for successful response conversations.members method'),
            ),
          },
        },
        description: 'Typical paginated success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_cursor', ok: false } } },
            schema: resolver(
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
                  'channel_not_found',
                  'invalid_limit',
                  'invalid_cursor',
                  'fetch_members_failed',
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
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response conversations.members method'),
            ),
          },
        },
        description: 'Typical error response when an invalid cursor is provided',
      },
    },
    security: [{ slackAuth: ['channels:read', 'groups:read', 'im:read', 'mpim:read'] }],
    tags: ['conversations'],
  }),
  validator(
    'query',
    type({
      'token?': 'string',
      'channel?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
