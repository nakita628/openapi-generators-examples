import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsPagingSchema,
} from '../components'

export const teamAccessLogsHandler = new Hono().get(
  '/team.accessLogs',
  describeRoute({
    description: 'Gets the access logs for the current team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/team.accessLogs',
    },
    operationId: 'team_accessLogs',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  logins: [
                    {
                      count: 1,
                      country: 'US',
                      date_first: 1422922864,
                      date_last: 1422922864,
                      ip: '127.0.0.1',
                      isp: 'BigCo ISP',
                      region: 'CA',
                      user_agent:
                        'SlackWeb Mozilla/5.0 (Macintosh; Intel Mac OS X 10_10_2) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/41.0.2272.35 Safari/537.36',
                      user_id: 'U45678',
                      username: 'alice',
                    },
                    {
                      count: 1,
                      country: 'US',
                      date_first: 1422922493,
                      date_last: 1422922493,
                      ip: '127.0.0.1',
                      isp: 'BigCo ISP',
                      region: 'CA',
                      user_agent:
                        'SlackWeb Mozilla/5.0 (iPhone; CPU iPhone OS 8_1_3 like Mac OS X) AppleWebKit/600.1.4 (KHTML, like Gecko) Version/8.0 Mobile/12B466 Safari/600.1.4',
                      user_id: 'U12345',
                      username: 'white_rabbit',
                    },
                  ],
                  ok: true,
                  paging: { count: 100, page: 1, pages: 1, total: 2 },
                },
              },
            },
            schema: resolver(
              v.pipe(
                v.strictObject({
                  logins: v.pipe(
                    v.array(
                      v.strictObject({
                        count: v.pipe(v.number(), v.integer()),
                        country: v.nullable(v.string()),
                        date_first: v.pipe(v.number(), v.integer()),
                        date_last: v.pipe(v.number(), v.integer()),
                        ip: v.nullable(v.string()),
                        isp: v.nullable(v.string()),
                        region: v.nullable(v.string()),
                        user_agent: v.string(),
                        user_id: DefsUserIdSchema,
                        username: v.string(),
                      }),
                    ),
                    v.minLength(1),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  ok: DefsOkTrueSchema,
                  paging: ObjsPagingSchema,
                }),
                v.description('Schema for successful response from team.accessLogs method'),
              ),
            ),
          },
        },
        description: 'This response demonstrates pagination and two access log entries.',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'paid_only', ok: false } } },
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
                    'paid_only',
                    'over_pagination_limit',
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
                v.description('Schema for error response from team.accessLogs method'),
              ),
            ),
          },
        },
        description:
          'A workspace must be on a paid plan to use this method, otherwise the `paid_only` error is thrown:',
      },
    },
    security: [{ slackAuth: ['admin'] }],
    tags: ['team'],
  }),
  validator(
    'query',
    v.object({
      token: v.string(),
      before: v.optional(v.string()),
      count: v.optional(v.string()),
      page: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
