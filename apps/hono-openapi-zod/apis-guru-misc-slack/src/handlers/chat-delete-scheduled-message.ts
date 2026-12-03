import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const chatDeleteScheduledMessageHandler = new Hono().post(
  '/chat.deleteScheduledMessage',
  describeRoute({
    description: 'Deletes a pending scheduled message from the queue.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.deleteScheduledMessage',
    },
    operationId: 'chat_deleteScheduledMessage',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              z
                .strictObject({ ok: DefsOkTrueSchema })
                .meta({
                  description:
                    'Schema for successful response from chat.deleteScheduledMessage method',
                }),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_scheduled_message_id', ok: false } } },
            schema: resolver(
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
                    'invalid_scheduled_message_id',
                    'channel_not_found',
                    'bad_token',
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
                })
                .meta({
                  description: 'Schema for error response from chat.deleteScheduledMessage method',
                }),
            ),
          },
        },
        description: 'Typical error response if no message is found',
      },
    },
    security: [{ slackAuth: ['chat:write:user', 'chat:write:bot'] }],
    tags: ['chat'],
  }),
  validator('header', z.object({ token: z.string() })),
  validator(
    'form',
    z.object({
      as_user: z
        .stringbool()
        .meta({
          description:
            'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
        })
        .exactOptional(),
      channel: z.string().meta({ description: 'The channel the scheduled_message is posting to' }),
      scheduled_message_id: z
        .string()
        .meta({ description: '`scheduled_message_id` returned from call to chat.scheduleMessage' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
