import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .strictObject({
                  members: z
                    .array(DefsUserIdSchema)
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  ok: DefsOkTrueSchema,
                  response_metadata: z.strictObject({ next_cursor: z.string() }),
                })
                .meta({
                  description: 'Schema for successful response conversations.members method',
                }),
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
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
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
                })
                .meta({ description: 'Schema for error response conversations.members method' }),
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
    z.object({
      token: z.string().exactOptional(),
      channel: z.string().exactOptional(),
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
