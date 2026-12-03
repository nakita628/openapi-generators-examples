import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsChannelSchema, DefsOkFalseSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

export const chatMeMessageHandler = new Hono().post(
  '/chat.meMessage',
  describeRoute({
    description: 'Share a me message into a channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.meMessage',
    },
    operationId: 'chat_meMessage',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: { value: { channel: 'C024BE7LR', ok: true, ts: '1417671948.000006' } },
            },
            schema: resolver(
              v.pipe(
                v.strictObject({
                  channel: v.optional(DefsChannelSchema),
                  ok: DefsOkTrueSchema,
                  ts: v.optional(DefsTsSchema),
                }),
                v.description('Schema for successful response from chat.meMessage method'),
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
                    'not_in_channel',
                    'is_archived',
                    'msg_too_long',
                    'no_text',
                    'rate_limited',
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
                v.description('Schema for error response from chat.meMessage method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['chat:write:user', 'chat:write:bot'] }],
    tags: ['chat'],
  }),
  validator('header', v.partial(v.object({ token: v.string() }))),
  validator(
    'form',
    v.partial(
      v.object({
        channel: v.pipe(
          v.string(),
          v.description(
            'Channel to send message to. Can be a public channel, private group or IM channel. Can be an encoded ID, or a name.',
          ),
        ),
        text: v.pipe(v.string(), v.description('Text of the message to send.')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
