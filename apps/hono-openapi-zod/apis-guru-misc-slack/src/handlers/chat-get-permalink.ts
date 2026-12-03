import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsChannelSchema, DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const chatGetPermalinkHandler = new Hono().get(
  '/chat.getPermalink',
  describeRoute({
    description: 'Retrieve a permalink URL for a specific extant message',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.getPermalink',
    },
    operationId: 'chat_getPermalink',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channel: 'C1H9RESGA',
                  ok: true,
                  permalink: 'https://ghostbusters.slack.com/archives/C1H9RESGA/p135854651500008',
                },
              },
            },
            schema: resolver(
              z
                .strictObject({
                  channel: DefsChannelSchema,
                  ok: DefsOkTrueSchema,
                  permalink: z.url(),
                })
                .meta({ description: 'Schema for successful response chat.getPermalink' }),
            ),
          },
        },
        description: 'Standard success response',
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
                    'channel_not_found',
                    'message_not_found',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'token_revoked',
                    'no_permission',
                    'org_login_required',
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
                    'fatal_error',
                  ]),
                  ok: DefsOkFalseSchema,
                })
                .meta({ description: 'Schema for error response from chat.getPermalink method' }),
            ),
          },
        },
        description: 'Error response when channel cannot be found',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['chat'],
  }),
  validator('query', z.object({ token: z.string(), channel: z.string(), message_ts: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
