import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .strictObject({
                  channel: DefsChannelSchema.exactOptional(),
                  ok: DefsOkTrueSchema,
                  ts: DefsTsSchema.exactOptional(),
                })
                .meta({ description: 'Schema for successful response from chat.meMessage method' }),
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
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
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
                })
                .meta({ description: 'Schema for error response from chat.meMessage method' }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['chat:write:user', 'chat:write:bot'] }],
    tags: ['chat'],
  }),
  validator('header', z.object({ token: z.string().exactOptional() })),
  validator(
    'form',
    z.object({
      channel: z
        .string()
        .meta({
          description:
            'Channel to send message to. Can be a public channel, private group or IM channel. Can be an encoded ID, or a name.',
        })
        .exactOptional(),
      text: z.string().meta({ description: 'Text of the message to send.' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
