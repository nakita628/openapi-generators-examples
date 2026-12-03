import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                logs: type(
                  type(
                    type({
                      'admin_app_id?': DefsAppIdSchema,
                      app_id: DefsAppIdSchema,
                      app_type: 'string',
                      change_type: 'string',
                      'channel?': DefsChannelSchema,
                      date: 'string',
                      scope: 'string',
                      'service_id?': 'string',
                      'service_type?': 'string',
                      user_id: DefsUserIdSchema,
                      user_name: 'string',
                      '+': 'reject',
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 1'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                ok: DefsOkTrueSchema,
                paging: ObjsPagingSchema,
                '+': 'reject',
              }).describe('Schema for successful response from team.integrationLogs method'),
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
              }).describe('Schema for error response from team.integrationLogs method'),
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
    type({
      token: 'string',
      'app_id?': 'string',
      'change_type?': 'string',
      'count?': 'string',
      'page?': 'string',
      'service_id?': 'string',
      'user?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
