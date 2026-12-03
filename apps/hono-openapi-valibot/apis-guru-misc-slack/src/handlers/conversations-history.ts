import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.strictObject({
                  channel_actions_count: v.pipe(v.number(), v.integer()),
                  channel_actions_ts: v.any(),
                  has_more: v.boolean(),
                  messages: v.pipe(
                    v.array(ObjsMessageSchema),
                    v.minLength(1),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  ok: DefsOkTrueSchema,
                  pin_count: v.pipe(v.number(), v.integer()),
                }),
                v.description('Schema for successful response from conversations.history method'),
              ),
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
              v.pipe(
                v.strictObject({
                  callstack: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Note: PHP callstack is only visible in dev/qa'),
                    ),
                  ),
                  error: v.picklist([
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
                  ]),
                  needed: v.optional(v.string()),
                  ok: DefsOkFalseSchema,
                  provided: v.optional(v.string()),
                }),
                v.description('Schema for error response from conversations.history method'),
              ),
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
    v.partial(
      v.object({
        token: v.string(),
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
        inclusive: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
  (c) => { throw new Error('Not implemented') },
)
