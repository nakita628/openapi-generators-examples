import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const dialogOpenHandler = new Hono().get(
  '/dialog.open',
  describeRoute({
    description: 'Open a dialog with a user',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/dialog.open',
    },
    operationId: 'dialog_open',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema }),
                v.description('Schema for successful response from dialog.open method'),
              ),
            ),
          },
        },
        description: 'Typical success response is quite minimal.',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'missing_trigger', ok: false } } },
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
                    'validation_errors',
                    'missing_trigger',
                    'missing_dialog',
                    'trigger_exchanged',
                    'trigger_expired',
                    'invalid_trigger',
                    'app_missing_action_url',
                    'cannot_create_dialog',
                    'failed_sending_dialog',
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
                }),
                v.description('Schema for error response from dialog.open method'),
              ),
            ),
          },
        },
        description: 'Typical error response, before getting to any possible validation errors.',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['dialog'],
  }),
  validator('query', v.object({ dialog: v.string(), trigger_id: v.string() })),
  validator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
