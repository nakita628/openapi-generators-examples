import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const chatUpdateHandler = new Hono().post(
  '/chat.update',
  describeRoute({
    description: 'Updates a message.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.update',
    },
    operationId: 'chat_update',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channel: 'C024BE91L',
                  message: { text: 'Updated text you carefully authored', user: 'U34567890' },
                  ok: true,
                  text: 'Updated text you carefully authored',
                  ts: '1401383885.000061',
                },
              },
            },
            schema: resolver(
              z
                .strictObject({
                  channel: z.string(),
                  message: z.object({
                    attachments: z.array(z.object({})).exactOptional(),
                    blocks: z.object({}).exactOptional(),
                    text: z.string(),
                  }),
                  ok: DefsOkTrueSchema,
                  text: z.string(),
                  ts: z.string(),
                })
                .meta({ description: 'Schema for successful response of chat.update method' }),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'cant_update_message', ok: false } } },
            schema: resolver(
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
                    'message_not_found',
                    'cant_update_message',
                    'channel_not_found',
                    'edit_window_closed',
                    'msg_too_long',
                    'too_many_attachments',
                    'rate_limited',
                    'no_text',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'token_revoked',
                    'no_permission',
                    'invalid_arg_name',
                    'invalid_array_arg',
                    'invalid_charset',
                    'invalid_form_data',
                    'invalid_post_type',
                    'missing_post_type',
                    'request_timeout',
                    'invalid_json',
                    'json_not_object',
                    'upgrade_required',
                    'fatal_error',
                    'is_inactive',
                  ]),
                  ok: DefsOkFalseSchema,
                })
                .meta({ description: 'Schema for error response chat.update method' }),
            ),
          },
        },
        description: 'Typical error response',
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
        .string()
        .meta({
          description:
            'Pass true to update the message as the authed user. [Bot users](/bot-users) in this context are considered authed users.',
        })
        .exactOptional(),
      attachments: z
        .string()
        .meta({
          description:
            "A JSON-based array of structured attachments, presented as a URL-encoded string. This field is required when not presenting `text`. If you don't include this field, the message's previous `attachments` will be retained. To remove previous `attachments`, include an empty array for this field.",
        })
        .exactOptional(),
      blocks: z
        .string()
        .meta({
          description:
            "A JSON-based array of [structured blocks](/block-kit/building), presented as a URL-encoded string. If you don't include this field, the message's previous `blocks` will be retained. To remove previous `blocks`, include an empty array for this field.",
        })
        .exactOptional(),
      channel: z.string().meta({ description: 'Channel containing the message to be updated.' }),
      link_names: z
        .string()
        .meta({
          description:
            'Find and link channel names and usernames. Defaults to `none`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `none`.',
        })
        .exactOptional(),
      parse: z
        .string()
        .meta({
          description:
            'Change how messages are treated. Defaults to `client`, unlike `chat.postMessage`. Accepts either `none` or `full`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `client`.',
        })
        .exactOptional(),
      text: z
        .string()
        .meta({
          description:
            "New text for the message, using the [default formatting rules](/reference/surfaces/formatting). It's not required when presenting `blocks` or `attachments`.",
        })
        .exactOptional(),
      ts: z.string().meta({ description: 'Timestamp of the message to be updated.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
