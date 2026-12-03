import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const appsPermissionsRequestHandler = new Hono().get(
  '/apps.permissions.request',
  describeRoute({
    description: 'Allows an app to request additional scopes',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/apps.permissions.request',
    },
    operationId: 'apps_permissions_request',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema }),
                v.description(
                  'Schema for successful response from apps.permissions.request method',
                ),
              ),
            ),
          },
        },
        description: 'Standard success response when used with a user token',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_trigger_id', ok: false } } },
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
                    'invalid_trigger',
                    'trigger_exchanged',
                    'invalid_scope',
                    'invalid_user',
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
                }),
                v.description('Schema for error response from apps.permissions.request method'),
              ),
            ),
          },
        },
        description: 'Standard failure response when trigger_id is invalid',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['apps.permissions', 'apps'],
  }),
  validator('query', v.object({ token: v.string(), scopes: v.string(), trigger_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
