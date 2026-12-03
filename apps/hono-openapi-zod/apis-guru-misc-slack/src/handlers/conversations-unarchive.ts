import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const conversationsUnarchiveHandler = new Hono().post(
  '/conversations.unarchive',
  describeRoute({
    description: 'Reverses conversation archival.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.unarchive',
    },
    operationId: 'conversations_unarchive',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              z
                .strictObject({ ok: DefsOkTrueSchema })
                .meta({
                  description: 'Schema for successful response from conversations.unarchive method',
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
                    'missing_scope',
                    'channel_not_found',
                    'not_archived',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'user_is_bot',
                    'user_is_restricted',
                    'user_is_ultra_restricted',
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
                    'team_added_to_org',
                    'missing_charset',
                    'superfluous_charset',
                  ]),
                  needed: z.string().exactOptional(),
                  ok: DefsOkFalseSchema,
                  provided: z.string().exactOptional(),
                })
                .meta({
                  description: 'Schema for error response from conversations.unarchive method',
                }),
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
      channel: z.string().meta({ description: 'ID of conversation to unarchive' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
