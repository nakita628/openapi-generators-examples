import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsReminderSchema } from '../components'

export const remindersAddHandler = new Hono().post(
  '/reminders.add',
  describeRoute({
    description: 'Creates a reminder.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/reminders.add',
    },
    operationId: 'reminders_add',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema, '+': 'reject' }).describe(
                'Schema for successful response from reminders.add method',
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
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
                  'cannot_parse',
                  'user_not_found',
                  'cannot_add_bot',
                  'cannot_add_slackbot',
                  'cannot_add_others',
                  'cannot_add_others_recurring',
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
                ),
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response from reminders.add method'),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['reminders:write'] }],
    tags: ['reminders'],
  }),
  validator('header', type({ token: 'string' })),
  validator(
    'form',
    type({
      text: type('string').describe('The content of the reminder'),
      time: type('string').describe(
        'When this reminder should happen: the Unix timestamp (up to five years from now), the number of seconds until the reminder (if within 24 hours), or a natural language description (Ex. "in 15 minutes," or "every Thursday")',
      ),
      'user?': type('string').describe(
        'The user who will receive the reminder. If no user is specified, the reminder will go to user who created it.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
