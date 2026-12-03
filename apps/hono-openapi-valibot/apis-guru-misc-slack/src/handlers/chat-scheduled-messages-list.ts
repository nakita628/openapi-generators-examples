import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.strictObject({
                  ok: DefsOkTrueSchema,
                  response_metadata: v.strictObject({ next_cursor: v.string() }),
                  scheduled_messages: v.array(
                    v.strictObject({
                      channel_id: DefsChannelIdSchema,
                      date_created: v.pipe(v.number(), v.integer()),
                      id: v.pipe(v.string(), v.regex(/^[Q][A-Z0-9]{8,}$/)),
                      post_at: v.pipe(v.number(), v.integer()),
                      text: v.optional(v.string()),
                    }),
                  ),
                }),
                v.description(
                  'Schema for successful response from chat.scheduledMessages.list method',
                ),
              ),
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
              v.pipe(
                v.strictObject({
                  callstack: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Note: PHP callstack is only visible in dev/qa'),
                    ),
                  ),
                  error: v.picklist([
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
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from chat.scheduledMessages.list method'),
              ),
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
    v.partial(
      v.object({
        channel: v.string(),
        latest: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        oldest: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
  validator('header', v.partial(v.object({ token: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
