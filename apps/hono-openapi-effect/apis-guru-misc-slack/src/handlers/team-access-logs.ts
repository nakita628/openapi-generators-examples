import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    logins: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          count: Schema.Number.check(Schema.isInt()),
                          country: Schema.NullOr(Schema.String),
                          date_first: Schema.Number.check(Schema.isInt()),
                          date_last: Schema.Number.check(Schema.isInt()),
                          ip: Schema.NullOr(Schema.String),
                          isp: Schema.NullOr(Schema.String),
                          region: Schema.NullOr(Schema.String),
                          user_agent: Schema.String,
                          user_id: DefsUserIdSchema,
                          username: Schema.String,
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'count',
                              'country',
                              'date_first',
                              'date_last',
                              'ip',
                              'isp',
                              'region',
                              'user_agent',
                              'user_id',
                              'username',
                            ].includes(key),
                          ),
                        ),
                      ),
                    ).check(Schema.isMinLength(1), Schema.isUnique()),
                    ok: DefsOkTrueSchema,
                    paging: ObjsPagingSchema,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['logins', 'ok', 'paging'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from team.accessLogs method',
                  }),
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
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    callstack: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Note: PHP callstack is only visible in dev/qa',
                      }),
                    ),
                    error: Schema.Literals([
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
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['callstack', 'error', 'ok'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for error response from team.accessLogs method',
                  }),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.String,
        before: Schema.optionalKey(Schema.String),
        count: Schema.optionalKey(Schema.String),
        page: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
