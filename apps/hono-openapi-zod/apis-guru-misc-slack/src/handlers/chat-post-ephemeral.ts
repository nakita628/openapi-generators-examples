import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

export const chatPostEphemeralHandler = new Hono().post(
  '/chat.postEphemeral',
  describeRoute({
    description: 'Sends an ephemeral message to a user in a channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.postEphemeral',
    },
    operationId: 'chat_postEphemeral',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { message_ts: '1502210682.580145', ok: true } } },
            schema: resolver(
              z
                .strictObject({ message_ts: DefsTsSchema, ok: DefsOkTrueSchema })
                .meta({
                  description: 'Schema for successful response from chat.postEphemeral method',
                }),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'user_not_in_channel', ok: false } } },
            schema: resolver(
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
                    'channel_not_found',
                    'is_archived',
                    'msg_too_long',
                    'no_text',
                    'restricted_action',
                    'too_many_attachments',
                    'user_not_in_channel',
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
                .meta({ description: 'Schema for error response from chat.postEphemeral method' }),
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
        .stringbool()
        .meta({
          description:
            'Pass true to post the message as the authed user. Defaults to true if the chat:write:bot scope is not included. Otherwise, defaults to false.',
        })
        .exactOptional(),
      attachments: z
        .string()
        .meta({
          description:
            'A JSON-based array of structured attachments, presented as a URL-encoded string.',
        })
        .exactOptional(),
      blocks: z
        .string()
        .meta({
          description:
            'A JSON-based array of structured blocks, presented as a URL-encoded string.',
        })
        .exactOptional(),
      channel: z
        .string()
        .meta({
          description:
            'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name.',
        }),
      icon_emoji: z
        .string()
        .meta({
          description:
            'Emoji to use as the icon for this message. Overrides `icon_url`. Must be used in conjunction with `as_user` set to `false`, otherwise ignored. See [authorship](#authorship) below.',
        })
        .exactOptional(),
      icon_url: z
        .string()
        .meta({
          description:
            'URL to an image to use as the icon for this message. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.',
        })
        .exactOptional(),
      link_names: z
        .stringbool()
        .meta({ description: 'Find and link channel names and usernames.' })
        .exactOptional(),
      parse: z
        .string()
        .meta({
          description:
            'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
        })
        .exactOptional(),
      text: z
        .string()
        .meta({
          description:
            'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
        })
        .exactOptional(),
      thread_ts: z
        .string()
        .meta({
          description:
            "Provide another message's `ts` value to post this message in a thread. Avoid using a reply's `ts` value; use its parent's value instead. Ephemeral messages in threads are only shown if there is already an active thread.",
        })
        .exactOptional(),
      user: z
        .string()
        .meta({
          description:
            '`id` of the user who will receive the ephemeral message. The user should be in the channel specified by the `channel` argument.',
        }),
      username: z
        .string()
        .meta({
          description:
            "Set your bot's user name. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.",
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
