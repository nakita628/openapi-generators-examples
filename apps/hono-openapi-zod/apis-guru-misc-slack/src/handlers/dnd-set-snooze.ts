import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const dndSetSnoozeHandler = new Hono().post(
  '/dnd.setSnooze',
  describeRoute({
    description: 'Turns on Do Not Disturb mode for the current user, or changes its duration.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/dnd.setSnooze',
    },
    operationId: 'dnd_setSnooze',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              z
                .strictObject({
                  ok: DefsOkTrueSchema,
                  snooze_enabled: z.boolean(),
                  snooze_endtime: z.int(),
                  snooze_remaining: z.int(),
                })
                .meta({ description: 'Schema for successful response from dnd.setSnooze method' }),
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
                    'missing_duration',
                    'snooze_failed',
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
                    'too_long',
                    'fatal_error',
                  ]),
                  ok: DefsOkFalseSchema,
                })
                .meta({ description: 'Schema for error response from dnd.setSnooze method' }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['dnd:write'] }],
    tags: ['dnd'],
  }),
  validator(
    'form',
    z.object({
      num_minutes: z
        .string()
        .meta({ description: 'Number of minutes, from now, to snooze until.' }),
      token: z.string().meta({ description: 'Authentication token. Requires scope: `dnd:write`' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
