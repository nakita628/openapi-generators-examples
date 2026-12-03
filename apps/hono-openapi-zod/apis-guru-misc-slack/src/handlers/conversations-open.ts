import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const conversationsOpenHandler = new Hono().post(
  '/conversations.open',
  describeRoute({
    description: 'Opens or resumes a direct message or multi-person direct message.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.open',
    },
    operationId: 'conversations_open',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { channel: { id: 'D069C7QFK' }, ok: true } } },
            schema: resolver(
              z
                .strictObject({
                  already_open: z.boolean().exactOptional(),
                  channel: z.any(),
                  no_op: z.boolean().exactOptional(),
                  ok: DefsOkTrueSchema,
                })
                .meta({
                  description:
                    'Schema for successful response from conversations.open method when opening channels, ims, mpims',
                }),
            ),
          },
        },
        description: 'Typical success response',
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
                    'method_not_supported_for_channel_type',
                    'user_not_found',
                    'user_not_visible',
                    'user_disabled',
                    'users_list_not_supplied',
                    'not_enough_users',
                    'too_many_users',
                    'invalid_user_combination',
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
                    'channel_not_found',
                  ]),
                  ok: DefsOkFalseSchema,
                })
                .meta({ description: 'Schema for error response from conversations.open method' }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['channels:write', 'groups:write', 'im:write', 'mpim:write'] }],
    tags: ['conversations'],
  }),
  validator('header', z.object({ token: z.string().exactOptional() })),
  validator(
    'form',
    z.object({
      channel: z
        .string()
        .meta({
          description:
            "Resume a conversation by supplying an `im` or `mpim`'s ID. Or provide the `users` field instead.",
        })
        .exactOptional(),
      return_im: z
        .stringbool()
        .meta({
          description:
            'Boolean, indicates you want the full IM channel definition in the response.',
        })
        .exactOptional(),
      users: z
        .string()
        .meta({
          description:
            'Comma separated lists of users. If only one user is included, this creates a 1:1 DM.  The ordering of the users is preserved whenever a multi-person direct message is returned. Supply a `channel` when not supplying `users`.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
