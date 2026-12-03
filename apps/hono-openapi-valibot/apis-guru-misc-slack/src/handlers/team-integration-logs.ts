import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DefsAppIdSchema,
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsPagingSchema,
} from '../components'

export const teamIntegrationLogsHandler = new Hono().get(
  '/team.integrationLogs',
  describeRoute({
    description: 'Gets the integration logs for the current team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/team.integrationLogs',
    },
    operationId: 'team_integrationLogs',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({
                  logs: v.pipe(
                    v.array(
                      v.strictObject({
                        admin_app_id: v.optional(DefsAppIdSchema),
                        app_id: DefsAppIdSchema,
                        app_type: v.string(),
                        change_type: v.string(),
                        channel: v.optional(DefsChannelSchema),
                        date: v.string(),
                        scope: v.string(),
                        service_id: v.optional(v.string()),
                        service_type: v.optional(v.string()),
                        user_id: DefsUserIdSchema,
                        user_name: v.string(),
                      }),
                    ),
                    v.minLength(1),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  ok: DefsOkTrueSchema,
                  paging: ObjsPagingSchema,
                }),
                v.description('Schema for successful response from team.integrationLogs method'),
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
                v.description('Schema for error response from team.integrationLogs method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin'] }],
    tags: ['team'],
  }),
  validator(
    'query',
    v.object({
      token: v.string(),
      app_id: v.optional(v.string()),
      change_type: v.optional(v.string()),
      count: v.optional(v.string()),
      page: v.optional(v.string()),
      service_id: v.optional(v.string()),
      user: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
