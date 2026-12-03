import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const dndEndSnoozeHandler = new Hono().post(
  '/dnd.endSnooze',
  describeRoute({
    description: "Ends the current user's snooze mode immediately.",
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/dnd.endSnooze',
    },
    operationId: 'dnd_endSnooze',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              z
                .strictObject({
                  dnd_enabled: z.boolean(),
                  next_dnd_end_ts: z.int(),
                  next_dnd_start_ts: z.int(),
                  ok: DefsOkTrueSchema,
                  snooze_enabled: z.boolean(),
                })
                .meta({ description: 'Schema for successful response from dnd.endSnooze method' }),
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
                    'snooze_not_active',
                    'snooze_end_failed',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'token_revoked',
                    'no_permission',
                    'org_login_required',
                    'user_is_bot',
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
                .meta({ description: 'Schema for error response from dnd.endSnooze method' }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['dnd:write'] }],
    tags: ['dnd'],
  }),
  validator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
