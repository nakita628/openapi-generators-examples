import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const remindersCompleteHandler = new Hono().post(
  '/reminders.complete',
  describeRoute({
    description: 'Marks a reminder as complete.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/reminders.complete',
    },
    operationId: 'reminders_complete',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              z
                .strictObject({ ok: DefsOkTrueSchema })
                .meta({
                  description: 'Schema for successful response from reminders.complete method',
                }),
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
                    'not_found',
                    'cannot_complete_recurring',
                    'cannot_complete_others',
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
                .meta({ description: 'Schema for error response from reminders.complete method' }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['reminders:write'] }],
    tags: ['reminders'],
  }),
  validator('header', z.object({ token: z.string().exactOptional() })),
  validator(
    'form',
    z.object({
      reminder: z
        .string()
        .meta({ description: 'The ID of the reminder to be marked as complete' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
