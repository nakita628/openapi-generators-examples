import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.strictObject({
                  channel: DefsChannelSchema,
                  ok: DefsOkTrueSchema,
                  permalink: v.pipe(v.string(), v.url()),
                }),
                v.description('Schema for successful response chat.getPermalink'),
              ),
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
                }),
                v.description('Schema for error response from chat.getPermalink method'),
              ),
            ),
          },
        },
        description: 'Error response when channel cannot be found',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['chat'],
  }),
  validator('query', v.object({ token: v.string(), channel: v.string(), message_ts: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
