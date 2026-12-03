import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.strictObject({
                  ok: DefsOkTrueSchema,
                  snooze_enabled: v.boolean(),
                  snooze_endtime: v.pipe(v.number(), v.integer()),
                  snooze_remaining: v.pipe(v.number(), v.integer()),
                }),
                v.description('Schema for successful response from dnd.setSnooze method'),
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
                }),
                v.description('Schema for error response from dnd.setSnooze method'),
              ),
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
    v.object({
      num_minutes: v.pipe(
        v.string(),
        v.description('Number of minutes, from now, to snooze until.'),
      ),
      token: v.pipe(v.string(), v.description('Authentication token. Requires scope: `dnd:write`')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
