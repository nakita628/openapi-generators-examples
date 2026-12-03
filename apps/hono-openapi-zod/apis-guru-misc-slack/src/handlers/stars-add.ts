import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const starsAddHandler = new Hono().post(
  '/stars.add',
  describeRoute({
    description: 'Adds a star to an item.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/stars.add',
    },
    operationId: 'stars_add',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              z
                .strictObject({ ok: DefsOkTrueSchema })
                .meta({ description: 'Schema for successful response from stars.add method' }),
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
                    'bad_timestamp',
                    'message_not_found',
                    'file_not_found',
                    'file_comment_not_found',
                    'channel_not_found',
                    'no_item_specified',
                    'already_starred',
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
                .meta({ description: 'Schema for error response from stars.add method' }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['stars:write'] }],
    tags: ['stars'],
  }),
  validator('header', z.object({ token: z.string() })),
  validator(
    'form',
    z.object({
      channel: z
        .string()
        .meta({
          description:
            'Channel to add star to, or channel where the message to add star to was posted (used with `timestamp`).',
        })
        .exactOptional(),
      file: z.string().meta({ description: 'File to add star to.' }).exactOptional(),
      file_comment: z
        .string()
        .meta({ description: 'File comment to add star to.' })
        .exactOptional(),
      timestamp: z
        .string()
        .meta({ description: 'Timestamp of the message to add star to.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
