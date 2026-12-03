import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.strictObject({
                  members: v.pipe(
                    v.array(DefsUserIdSchema),
                    v.minLength(1),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  ok: DefsOkTrueSchema,
                  response_metadata: v.strictObject({ next_cursor: v.string() }),
                }),
                v.description('Schema for successful response conversations.members method'),
              ),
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
              v.pipe(
                v.strictObject({
                  callstack: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Note: PHP callstack is only visible in dev/qa'),
                    ),
                  ),
                  error: v.picklist([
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
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response conversations.members method'),
              ),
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
    v.partial(
      v.object({
        token: v.string(),
        channel: v.string(),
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
